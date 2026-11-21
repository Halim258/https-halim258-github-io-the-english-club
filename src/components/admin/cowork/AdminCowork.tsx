import { useEffect, useMemo, useState } from "react";
import { Coffee, LogIn, LogOut, Printer, Search, Settings, Timer, UserPlus, Users, Wallet, BarChart3, AlertCircle, Hourglass, MessageCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { billTotal, egp, formatDuration, minutesSince, normalizePhone } from "@/lib/cowork";

type Visitor = { id: string; name: string; phone: string; notes: string | null; created_at: string };
type Item = { id: string; session_id: string; name: string; unit_price: number; quantity: number; created_at: string };
type Session = {
  id: string; visitor_id: string; check_in: string; check_out: string | null; minutes: number | null; hourly_rate: number;
  time_cost: number | null; drinks_total: number | null; total: number | null; status: "open" | "unpaid" | "paid";
  payment_method: string | null; paid_at: string | null; receipt_no: number | null;
};
type MenuItem = { id: string; name: string; price: number; section: string };

const db = supabase as any;
const startOfDay = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };

function useNow() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  return now;
}

export default function AdminCowork() {
  const { toast } = useToast();
  const now = useNow();
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [rate, setRate] = useState(10);
  const [rateInput, setRateInput] = useState("10");
  const [query, setQuery] = useState("");
  const [newV, setNewV] = useState({ name: "", phone: "", notes: "" });
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [historyFor, setHistoryFor] = useState<string | null>(null);
  const [receiptFor, setReceiptFor] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const fail = (title: string, e: any) => toast({ title, description: e?.message, variant: "destructive" });

  const load = async () => {
    const [v, s, i, m, st] = await Promise.all([
      db.from("cowork_visitors").select("*").order("name"),
      db.from("cowork_sessions").select("*").order("check_in", { ascending: false }).limit(2000),
      db.from("cowork_session_items").select("*").order("created_at", { ascending: false }).limit(5000),
      db.from("menu_items").select("id,name,price,section").eq("active", true).order("sort_order").order("name"),
      db.from("cowork_settings").select("hourly_rate").eq("id", 1).maybeSingle(),
    ]);
    if (v.error) return fail("Could not load visitors", v.error);
    setVisitors(v.data || []); setSessions(s.data || []); setItems([...(i.data || [])].reverse()); setMenu(m.data || []);
    if (st.data) { setRate(Number(st.data.hourly_rate)); setRateInput(String(st.data.hourly_rate)); }
  };
  useEffect(() => {
    load();
    // Keep the screen current when several staff use it: refresh every 30s and when the tab regains focus.
    const t = setInterval(load, 30000);
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => { clearInterval(t); window.removeEventListener("focus", onFocus); };
  }, []);

  const vMap = useMemo(() => new Map(visitors.map(v => [v.id, v])), [visitors]);
  const itemsBy = useMemo(() => { const m = new Map<string, Item[]>(); items.forEach(i => m.set(i.session_id, [...(m.get(i.session_id) || []), i])); return m; }, [items]);
  const open = sessions.filter(s => s.status === "open");
  const unpaid = sessions.filter(s => s.status === "unpaid");
  const today = startOfDay().getTime();
  const todays = sessions.filter(s => new Date(s.check_in).getTime() >= today);
  const paidToday = sessions.filter(s => s.status === "paid" && s.paid_at && new Date(s.paid_at).getTime() >= today);
  const runningNow = open.reduce((n, s) => n + billTotal(minutesSince(s.check_in, now), s.hourly_rate, itemsBy.get(s.id) || []), 0);
  // Most-ordered drinks first, for one-tap adding
  const popular = useMemo(() => {
    const c = new Map<string, number>(); items.forEach(i => c.set(i.name, (c.get(i.name) || 0) + i.quantity));
    return [...menu].sort((a, b) => (c.get(b.name) || 0) - (c.get(a.name) || 0)).slice(0, 6);
  }, [items, menu]);
  const drinksToday = todays.flatMap(s => itemsBy.get(s.id) || []).reduce((n, i) => n + i.quantity, 0);

  const q = query.trim().toLowerCase(); const qp = normalizePhone(query);
  const matches = q ? visitors.filter(v => v.name.toLowerCase().includes(q) || (qp.length >= 3 && v.phone.includes(qp))) : [];

  const run = async (fn: () => Promise<{ error: any }>, ok: string) => {
    setBusy(true); const { error } = await fn(); setBusy(false);
    if (error) { fail("Something went wrong", error); return; }
    toast({ title: ok }); await load();
  };

  const addVisitor = async (andCheckIn = false) => {
    const name = newV.name.trim(); const phone = normalizePhone(newV.phone);
    if (!name || name.length > 120) return toast({ title: "Enter a name", variant: "destructive" });
    if (!/^[0-9+]{6,20}$/.test(phone)) return toast({ title: "Enter a valid phone number", variant: "destructive" });
    const existing = visitors.find(v => v.phone === phone);
    if (existing) { setQuery(existing.phone); return toast({ title: `${existing.name} is already registered` }); }
    if (andCheckIn) {
      setBusy(true);
      const ins = await db.from("cowork_visitors").insert({ name, phone, notes: newV.notes.trim().slice(0, 2000) || null }).select("id").single();
      setBusy(false);
      if (ins.error) return fail("Could not register visitor", ins.error);
      await run(() => db.rpc("cowork_check_in", { _visitor: ins.data.id }), `${name} registered and checked in`);
    } else {
      await run(() => db.from("cowork_visitors").insert({ name, phone, notes: newV.notes.trim().slice(0, 2000) || null }), "Visitor registered");
    }
    setNewV({ name: "", phone: "", notes: "" }); setQuery(phone);
  };

  const checkIn = (vid: string) => run(() => db.rpc("cowork_check_in", { _visitor: vid }), "Checked in, timer started");
  const saveRate = () => {
    const r = Number(rateInput); if (!(r >= 0) || r > 10000) return toast({ title: "Enter a valid price", variant: "destructive" });
    run(() => db.from("cowork_settings").upsert({ id: 1, hourly_rate: r, updated_at: new Date().toISOString() }), "Hourly price saved");
  };

  const sessionRow = (s: Session) => {
    const v = vMap.get(s.visitor_id); const its = itemsBy.get(s.id) || [];
    const live = s.status === "open";
    const total = live ? billTotal(minutesSince(s.check_in, now), s.hourly_rate, its) : Number(s.total);
    const longStay = live && minutesSince(s.check_in, now) >= 240;
    const waText = v && s.status === "unpaid" ? `https://wa.me/${v.phone.replace(/^\+/, "").replace(/^0/, "20")}?text=${encodeURIComponent(`Hello ${v.name}, this is The English Club. Your coworking bill of ${egp(s.total)} from ${new Date(s.check_in).toLocaleDateString()} is still open. Thank you!`)}` : null;
    return (
      <div key={s.id} className={`rounded-lg border bg-card transition ${longStay ? "border-accent" : "border-border"}`}>
      <button onClick={() => setActiveSession(s.id)} className="w-full text-left p-3 hover:bg-muted/50 transition min-h-[44px]">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0"><p className="font-semibold truncate">{v?.name || "Visitor"}</p><p className="text-xs text-muted-foreground">{v?.phone} · in {new Date(s.check_in).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p></div>
          <div className="text-right shrink-0">
            {live ? <p className="font-mono text-lg tabular-nums text-primary">{formatDuration(now - new Date(s.check_in).getTime())}</p>
              : <Badge variant={s.status === "paid" ? "secondary" : "destructive"}>{s.status}</Badge>}
            <p className="text-sm font-semibold tabular-nums">{egp(total)}</p>
            <p className="text-xs text-muted-foreground">{live ? "so far" : ""}{its.length ? `${live ? " · " : ""}${its.reduce((n, i) => n + i.quantity, 0)} drinks` : ""}</p>
          </div>
        </div>
        {longStay && <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><Hourglass className="h-3 w-3" />Inside over 4 hours</p>}
      </button>
      {live && (
        <div className="grid grid-cols-2 gap-1 border-t border-border p-1">
          <Button size="sm" variant="ghost" className="h-10" onClick={() => setActiveSession(s.id)}><Coffee className="h-4 w-4 mr-1" />Add drink</Button>
          <Button size="sm" variant="ghost" className="h-10 text-destructive" disabled={busy} onClick={() => { if (confirm(`Check out ${v?.name || "visitor"}? Total ${egp(total)}`)) run(() => db.rpc("cowork_checkout", { _session: s.id }), "Checked out, bill ready").then(() => setActiveSession(s.id)); }}><LogOut className="h-4 w-4 mr-1" />Check out</Button>
        </div>
      )}
      {waText && (
        <div className="border-t border-border p-1">
          <Button asChild size="sm" variant="ghost" className="h-10 w-full"><a href={waText} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4 mr-1" />Send reminder on WhatsApp</a></Button>
        </div>
      )}
      </div>
    );
  };

  const stat = (icon: React.ElementType, label: string, value: string | number) => { const I = icon; return (
    <div className="rounded-lg border border-border bg-card p-3"><div className="flex items-center gap-2 text-xs text-muted-foreground"><I className="h-4 w-4" />{label}</div><p className="mt-1 text-xl font-semibold">{value}</p></div>
  ); };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div><h2 className="font-heading text-2xl">Coworking Space</h2><p className="text-sm text-muted-foreground">Find or register, check in, add drinks, check out, take payment. {egp(rate)} per hour, by the minute.</p></div>
        <Button variant="outline" size="icon" className="h-11 w-11 shrink-0" aria-label="Refresh" onClick={load}><RefreshCw className="h-4 w-4" /></Button>
      </div>
      <Tabs defaultValue="dashboard">
        <TabsList className="grid grid-cols-4 sm:flex w-full sm:w-auto h-auto">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger><TabsTrigger value="visitors">Visitors</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger><TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
            {stat(Users, "Inside now", open.length)}{stat(Timer, "Running bills", egp(runningNow))}{stat(Wallet, "Income today", egp(paidToday.reduce((n, s) => n + Number(s.total), 0)))}
            {stat(LogIn, "Visitors today", new Set(todays.map(s => s.visitor_id)).size)}{stat(AlertCircle, "Unpaid bills", `${unpaid.length} · ${egp(unpaid.reduce((n, s) => n + Number(s.total), 0))}`)}
            {stat(Coffee, "Drinks today", drinksToday)}
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <section className="space-y-2 rounded-xl border border-border p-3 sm:p-4">
              <h3 className="font-semibold flex items-center gap-2"><Search className="h-4 w-4" />Find visitor</h3>
              <Input className="h-11 text-base sm:text-sm" placeholder="Name or phone" value={query} onChange={e => setQuery(e.target.value)} />
              {matches.slice(0, 8).map(v => { const isIn = open.some(s => s.visitor_id === v.id); return (
                <div key={v.id} className="flex items-center justify-between gap-2 rounded-lg border border-border p-2">
                  <button className="text-left min-w-0 flex-1 min-h-[44px]" onClick={() => setHistoryFor(v.id)}><p className="font-medium truncate">{v.name}</p><p className="text-xs text-muted-foreground">{v.phone} · {sessions.filter(s => s.visitor_id === v.id).length} visits</p></button>
                  {isIn ? <Badge>Inside</Badge> : <Button className="h-11 shrink-0" disabled={busy} onClick={() => checkIn(v.id)}><LogIn className="h-4 w-4 mr-1" />Check in</Button>}
                </div>); })}
              {q && !matches.length && <p className="text-sm text-muted-foreground">No visitor found. Register below.</p>}
              <div className="pt-2 border-t border-border space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-2"><UserPlus className="h-4 w-4" />New visitor</h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  <Input placeholder="Name" maxLength={120} value={newV.name} onChange={e => setNewV({ ...newV, name: e.target.value })} />
                  <Input placeholder="Phone" inputMode="tel" maxLength={25} value={newV.phone} onChange={e => setNewV({ ...newV, phone: e.target.value })} />
                </div>
                <Input placeholder="Notes (optional)" maxLength={2000} value={newV.notes} onChange={e => setNewV({ ...newV, notes: e.target.value })} />
                <div className="grid sm:grid-cols-2 gap-2">
                  <Button disabled={busy} onClick={() => addVisitor(true)} className="h-11"><LogIn className="h-4 w-4 mr-1" />Register &amp; check in</Button>
                  <Button disabled={busy} variant="outline" onClick={() => addVisitor(false)} className="h-11">Register only</Button>
                </div>
              </div>
            </section>
            <section className="space-y-2 rounded-xl border border-border p-3 sm:p-4">
              <h3 className="font-semibold flex items-center gap-2"><Timer className="h-4 w-4" />Inside now ({open.length})</h3>
              {open.length ? [...open].sort((a, b) => a.check_in.localeCompare(b.check_in)).map(sessionRow) : <p className="text-sm text-muted-foreground">Nobody is checked in.</p>}
              {unpaid.length > 0 && <><h3 className="font-semibold pt-3">Unpaid bills</h3>{unpaid.map(sessionRow)}</>}
            </section>
          </div>
        </TabsContent>

        <TabsContent value="visitors" className="space-y-3">
          <Input className="h-11 text-base sm:text-sm" placeholder="Search by name or phone" value={query} onChange={e => setQuery(e.target.value)} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {(q ? matches : visitors).map(v => { const vs = sessions.filter(s => s.visitor_id === v.id && s.status !== "open"); return (
              <button key={v.id} onClick={() => setHistoryFor(v.id)} className="text-left rounded-lg border border-border bg-card p-3 hover:bg-muted/50 min-h-[44px]">
                <p className="font-semibold truncate">{v.name}</p><p className="text-xs text-muted-foreground">{v.phone}</p>
                <p className="text-xs mt-1">{vs.length} visits · {(vs.reduce((n, s) => n + (s.minutes || 0), 0) / 60).toFixed(1)} h · {egp(vs.filter(s => s.status === "paid").reduce((n, s) => n + Number(s.total), 0))} paid</p>
              </button>); })}
          </div>
        </TabsContent>

        <TabsContent value="reports"><Reports sessions={sessions} /></TabsContent>

        <TabsContent value="settings">
          <div className="max-w-sm space-y-2 rounded-xl border border-border p-4">
            <h3 className="font-semibold flex items-center gap-2"><Settings className="h-4 w-4" />Hourly price</h3>
            <Label htmlFor="rate">EGP per hour</Label>
            <Input id="rate" type="number" min={0} step="0.5" value={rateInput} onChange={e => setRateInput(e.target.value)} />
            <p className="text-xs text-muted-foreground">New check-ins use the new price. Drinks and their prices come from the café menu.</p>
            <Button disabled={busy} onClick={saveRate}>Save</Button>
          </div>
        </TabsContent>
      </Tabs>

      {activeSession && (() => { const s = sessions.find(x => x.id === activeSession); if (!s) return null; return (
        <SessionDialog s={s} visitor={vMap.get(s.visitor_id)} its={itemsBy.get(s.id) || []} menu={menu} popular={popular} now={now} busy={busy}
          onClose={() => setActiveSession(null)} run={run} onReceipt={() => setReceiptFor(s.id)} />); })()}
      {historyFor && vMap.get(historyFor) && (
        <HistoryDialog v={vMap.get(historyFor)!} sessions={sessions.filter(s => s.visitor_id === historyFor)} itemsBy={itemsBy}
          onClose={() => setHistoryFor(null)} onOpen={id => { setHistoryFor(null); setActiveSession(id); }}
          onSaveNotes={notes => run(() => db.from("cowork_visitors").update({ notes: notes.slice(0, 2000) || null }).eq("id", historyFor), "Notes saved")} />
      )}
      {receiptFor && (() => { const s = sessions.find(x => x.id === receiptFor); return s ? <ReceiptDialog s={s} v={vMap.get(s.visitor_id)} its={itemsBy.get(s.id) || []} onClose={() => setReceiptFor(null)} /> : null; })()}
    </div>
  );
}

function SessionDialog({ s, visitor, its, menu, popular, now, busy, onClose, run, onReceipt }: {
  s: Session; visitor?: Visitor; its: Item[]; menu: MenuItem[]; popular: MenuItem[]; now: number; busy: boolean; onClose: () => void;
  run: (fn: () => Promise<{ error: any }>, ok: string) => Promise<unknown>; onReceipt: () => void;
}) {
  const [itemId, setItemId] = useState(""); const [qty, setQty] = useState(1);
  const live = s.status === "open";
  const mins = live ? minutesSince(s.check_in, now) : s.minutes || 0;
  const tc = live ? Math.round(mins / 60 * s.hourly_rate * 100) / 100 : Number(s.time_cost);
  const dt = its.reduce((n, i) => n + Number(i.unit_price) * i.quantity, 0);
  const total = live ? billTotal(mins, s.hourly_rate, its) : Number(s.total);
  return (
    <Dialog open onOpenChange={o => !o && onClose()}>
      <DialogContent className="max-w-lg w-[calc(100vw-1rem)] max-h-[90dvh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader><DialogTitle className="text-left pr-6"><span className="block truncate">{visitor?.name}</span><span className="block text-sm font-normal text-muted-foreground">{visitor?.phone}</span></DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div className="rounded-lg bg-muted p-3 text-center">
            <p className="text-xs text-muted-foreground">{live ? "Time inside" : "Stayed"}</p>
            <p className="font-mono text-3xl tabular-nums">{live ? formatDuration(now - new Date(s.check_in).getTime()) : `${Math.floor(mins / 60)}h ${mins % 60}m`}</p>
            <p className="text-xs text-muted-foreground">In {new Date(s.check_in).toLocaleString()}{s.check_out ? ` · Out ${new Date(s.check_out).toLocaleTimeString()}` : ""}</p>
          </div>
          {live && popular.length > 0 && (
            <div>
              <p className="mb-1 text-xs text-muted-foreground">Quick add</p>
              <div className="flex flex-wrap gap-2">
                {popular.map(m => (
                  <Button key={m.id} size="sm" variant="outline" className="h-11" disabled={busy}
                    onClick={() => run(() => db.rpc("cowork_add_item", { _session: s.id, _menu_item: m.id, _qty: 1 }), `${m.name} added`)}>
                    <Coffee className="h-3.5 w-3.5 mr-1" />{m.name} · {egp(m.price)}
                  </Button>
                ))}
              </div>
            </div>
          )}
          {live && (
            <div className="grid grid-cols-[1fr_4.5rem] sm:flex gap-2">
              <select aria-label="Drink" className="col-span-2 sm:flex-1 min-w-0 h-11 text-base sm:text-sm rounded-md border border-input bg-background px-2 text-sm" value={itemId} onChange={e => setItemId(e.target.value)}>
                <option value="">Add a drink…</option>
                {[...new Set(menu.map(m => m.section))].map(sec => (
                  <optgroup key={sec} label={sec}>{menu.filter(m => m.section === sec).map(m => <option key={m.id} value={m.id}>{m.name} · {egp(m.price)}</option>)}</optgroup>
                ))}
              </select>
              <Input aria-label="Quantity" type="number" min={1} max={100} className="sm:w-20 h-11 text-base sm:text-sm" value={qty} onChange={e => setQty(Math.min(100, Math.max(1, Number(e.target.value) || 1)))} />
              <Button className="h-11 w-full sm:w-auto" disabled={!itemId || busy} onClick={async () => { await run(() => db.rpc("cowork_add_item", { _session: s.id, _menu_item: itemId, _qty: qty }), "Added"); setItemId(""); setQty(1); }}>Add</Button>
            </div>
          )}
          <div className="text-sm divide-y divide-border rounded-lg border border-border">
            <div className="flex justify-between gap-3 p-2"><span className="min-w-0">Time ({mins} min × {egp(s.hourly_rate)}/h)</span><span>{egp(tc)}</span></div>
            {its.map(i => (
              <div key={i.id} className="flex justify-between items-center gap-2 p-2"><span className="min-w-0 break-words">{i.quantity} × {i.name}</span>
                <span className="flex items-center gap-2 shrink-0">{egp(Number(i.unit_price) * i.quantity)}
                  {live && <button aria-label={`Remove ${i.name}`} className="min-h-[44px] px-2 text-xs text-destructive underline" onClick={() => run(() => db.from("cowork_session_items").delete().eq("id", i.id), "Removed")}>remove</button>}</span></div>
            ))}
            <div className="flex justify-between p-2 text-muted-foreground"><span>Drinks</span><span>{egp(dt)}</span></div>
            <div className="flex justify-between p-2 font-semibold text-base"><span>{live ? "Total so far" : "Total"}</span><span>{egp(total)}</span></div>
          </div>
          {live && <Button className="w-full h-12 text-base" variant="destructive" disabled={busy} onClick={() => { if (confirm(`Check out ${visitor?.name || "visitor"}? Total ${egp(total)}`)) run(() => db.rpc("cowork_checkout", { _session: s.id }), "Checked out, bill ready"); }}><LogOut className="h-4 w-4 mr-2" />Check out</Button>}
          {s.status === "unpaid" && (
            <div className="grid grid-cols-2 gap-2">
              <Button className="h-11" disabled={busy} onClick={() => run(() => db.rpc("cowork_mark_paid", { _session: s.id, _method: "cash", _paid: true }), "Paid in cash")}>Paid cash</Button>
              <Button className="h-11" variant="secondary" disabled={busy} onClick={() => run(() => db.rpc("cowork_mark_paid", { _session: s.id, _method: "card", _paid: true }), "Paid by card")}>Paid card</Button>
            </div>
          )}
          {s.status === "paid" && (
            <div className="flex flex-col sm:flex-row gap-2">
              <Button className="flex-1 h-11" onClick={onReceipt}><Printer className="h-4 w-4 mr-2" />Receipt #{s.receipt_no}</Button>
              <Button className="h-11" variant="outline" disabled={busy} onClick={() => run(() => db.rpc("cowork_mark_paid", { _session: s.id, _method: "cash", _paid: false }), "Marked unpaid")}>Mark unpaid</Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function HistoryDialog({ v, sessions, itemsBy, onClose, onOpen, onSaveNotes }: {
  v: Visitor; sessions: Session[]; itemsBy: Map<string, Item[]>; onClose: () => void; onOpen: (id: string) => void; onSaveNotes: (n: string) => void;
}) {
  const [notes, setNotes] = useState(v.notes || "");
  const closed = sessions.filter(s => s.status !== "open");
  const fav = new Map<string, number>(); sessions.forEach(s => (itemsBy.get(s.id) || []).forEach(i => fav.set(i.name, (fav.get(i.name) || 0) + i.quantity)));
  const favs = [...fav.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  return (
    <Dialog open onOpenChange={o => !o && onClose()}>
      <DialogContent className="max-w-lg w-[calc(100vw-1rem)] max-h-[90dvh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader><DialogTitle className="text-left pr-6"><span className="block truncate">{v.name}</span><span className="block text-sm font-normal text-muted-foreground">{v.phone}</span></DialogTitle></DialogHeader>
        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div className="rounded-lg bg-muted p-2"><p className="text-xs text-muted-foreground">Visits</p><p className="font-semibold">{sessions.length}</p></div>
          <div className="rounded-lg bg-muted p-2"><p className="text-xs text-muted-foreground">Hours</p><p className="font-semibold">{(closed.reduce((n, s) => n + (s.minutes || 0), 0) / 60).toFixed(1)}</p></div>
          <div className="rounded-lg bg-muted p-2"><p className="text-xs text-muted-foreground">Paid</p><p className="font-semibold">{egp(closed.filter(s => s.status === "paid").reduce((n, s) => n + Number(s.total), 0))}</p></div>
        </div>
        <p className="text-sm"><span className="text-muted-foreground">Favourite drinks: </span>{favs.length ? favs.map(([n, c]) => `${n} (${c})`).join(", ") : "none yet"}</p>
        <div className="space-y-1"><Label htmlFor="vnotes">Notes</Label><Textarea id="vnotes" maxLength={2000} value={notes} onChange={e => setNotes(e.target.value)} /><Button className="h-11 w-full sm:w-auto" variant="outline" onClick={() => onSaveNotes(notes.trim())}>Save notes</Button></div>
        <div className="space-y-1">
          {sessions.map(s => (
            <button key={s.id} onClick={() => onOpen(s.id)} className="w-full flex justify-between items-center gap-2 text-sm text-left rounded-md border border-border p-3 hover:bg-muted/50 min-h-[48px]">
              <span className="min-w-0">{new Date(s.check_in).toLocaleDateString()} · {s.status === "open" ? "inside now" : `${s.minutes} min`}</span>
              <span className="flex items-center gap-2 shrink-0">{s.total != null && egp(s.total)}<Badge variant={s.status === "paid" ? "secondary" : s.status === "open" ? "default" : "destructive"}>{s.status}</Badge></span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ReceiptDialog({ s, v, its, onClose }: { s: Session; v?: Visitor; its: Item[]; onClose: () => void }) {
  return (
    <Dialog open onOpenChange={o => !o && onClose()}>
      <DialogContent className="max-w-sm">
        <div id="cowork-receipt" className="space-y-2 text-sm">
          <div className="text-center"><p className="font-heading text-lg">The English Club</p><p className="text-xs">Coworking receipt #{s.receipt_no}</p></div>
          <p>{v?.name} · {v?.phone}</p>
          <p className="text-xs">{new Date(s.check_in).toLocaleString()} – {s.check_out && new Date(s.check_out).toLocaleTimeString()}</p>
          <div className="border-t border-b border-border py-2 space-y-1">
            <div className="flex justify-between"><span>Workspace {s.minutes} min</span><span>{egp(s.time_cost)}</span></div>
            {its.map(i => <div key={i.id} className="flex justify-between"><span>{i.quantity} × {i.name}</span><span>{egp(Number(i.unit_price) * i.quantity)}</span></div>)}
          </div>
          <div className="flex justify-between font-semibold"><span>Total</span><span>{egp(s.total)}</span></div>
          <p className="text-xs">Paid by {s.payment_method} · {s.paid_at && new Date(s.paid_at).toLocaleString()}</p>
        </div>
        <Button onClick={() => {
          const w = window.open("", "_blank", "width=380,height=600"); if (!w) return;
          w.document.write(`<html><head><title>Receipt</title><style>body{font-family:sans-serif;font-size:13px;padding:16px} .flex{display:flex;justify-content:space-between}</style></head><body>${document.getElementById("cowork-receipt")?.innerHTML || ""}</body></html>`);
          w.document.close(); w.focus(); w.print();
        }}><Printer className="h-4 w-4 mr-2" />Print</Button>
      </DialogContent>
    </Dialog>
  );
}

function Reports({ sessions }: { sessions: Session[] }) {
  const [mode, setMode] = useState<"day" | "week" | "month">("day");
  const rows = useMemo(() => {
    const m = new Map<string, { income: number; visits: number }>();
    sessions.filter(s => s.status === "paid" && s.paid_at).forEach(s => {
      const d = new Date(s.paid_at!);
      let key: string;
      if (mode === "day") key = d.toLocaleDateString("en-CA");
      else if (mode === "month") key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      else { const x = startOfDay(d); x.setDate(x.getDate() - ((x.getDay() + 1) % 7)); key = `Week of ${x.toLocaleDateString("en-CA")}`; }
      const r = m.get(key) || { income: 0, visits: 0 }; r.income += Number(s.total); r.visits++; m.set(key, r);
    });
    return [...m.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [sessions, mode]);
  const max = Math.max(1, ...rows.map(r => r[1].income));
  return (
    <div className="space-y-3">
      <div className="flex gap-2">{(["day", "week", "month"] as const).map(k => <Button key={k} size="sm" variant={mode === k ? "default" : "outline"} onClick={() => setMode(k)}>{k === "day" ? "Daily" : k === "week" ? "Weekly" : "Monthly"}</Button>)}</div>
      {!rows.length && <p className="text-sm text-muted-foreground flex items-center gap-2"><BarChart3 className="h-4 w-4" />No paid bills yet.</p>}
      {rows.map(([k, r]) => (
        <div key={k} className="rounded-lg border border-border p-2">
          <div className="flex justify-between text-sm"><span>{k}</span><span className="font-semibold">{egp(r.income)} · {r.visits} visits</span></div>
          <div className="mt-1 h-2 rounded bg-muted"><div className="h-2 rounded bg-primary" style={{ width: `${(r.income / max) * 100}%` }} /></div>
        </div>
      ))}
    </div>
  );
}
