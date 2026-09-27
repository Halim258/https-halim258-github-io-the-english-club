import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2, Eye, EyeOff, Check, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface Item {
  id: string;
  section: string;
  name: string;
  description: string | null;
  price: number;
  sort_order: number;
  active: boolean;
}

const db = supabase as any;
const empty = { section: "Drinks", name: "", description: "", price: "", sort_order: "" };

export default function Menu() {
  const { role } = useAuth();
  const isStaff = role === "admin" || role === "secretary";
  const { toast } = useToast();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);

  const load = async () => {
    const { data } = await db.from("menu_items").select("*").order("sort_order").order("name");
    setItems((data as Item[]) || []);
    setLoading(false);
  };
  useEffect(() => { load(); document.title = "Menu — The English Club"; }, []);

  const save = async () => {
    if (!form.name.trim()) return;
    const payload = {
      section: form.section.trim() || "Drinks",
      name: form.name.trim(),
      description: form.description.trim() || null,
      price: Number(form.price) || 0,
      sort_order: Number(form.sort_order) || items.length + 1,
    };
    const { error } = editId
      ? await db.from("menu_items").update(payload).eq("id", editId)
      : await db.from("menu_items").insert(payload);
    if (error) return toast({ title: "Could not save", description: error.message, variant: "destructive" });
    setForm(empty); setEditId(null); load();
  };

  const startEdit = (i: Item) => {
    setEditId(i.id);
    setForm({ section: i.section, name: i.name, description: i.description || "", price: String(i.price), sort_order: String(i.sort_order) });
  };
  const remove = async (i: Item) => {
    if (!confirm(`Delete "${i.name}"?`)) return;
    await db.from("menu_items").delete().eq("id", i.id); load();
  };
  const toggle = async (i: Item) => { await db.from("menu_items").update({ active: !i.active }).eq("id", i.id); load(); };

  const visible = editing ? items : items.filter((i) => i.active);
  const sections = Array.from(new Set(visible.map((i) => i.section)));

  return (
    <div className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto max-w-xl">
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">The English Club</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-foreground">Menu</h1>
          <p className="mt-2 text-sm text-muted-foreground">All prices in Egyptian pounds (EGP)</p>
          {isStaff && (
            <Button variant={editing ? "default" : "outline"} size="sm" className="mt-4" onClick={() => { setEditing(!editing); setEditId(null); setForm(empty); }}>
              {editing ? <><Check className="mr-1 h-4 w-4" /> Done editing</> : <><Pencil className="mr-1 h-4 w-4" /> Edit menu</>}
            </Button>
          )}
        </header>

        {editing && (
          <div className="mb-8 space-y-2 rounded-xl border bg-card p-4">
            <p className="text-sm font-semibold">{editId ? "Edit item" : "Add item"}</p>
            <div className="grid grid-cols-2 gap-2">
              <Input placeholder="Section (e.g. Drinks)" value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })} />
              <Input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </div>
            <Input placeholder="Item name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Details (optional)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <Input placeholder="Order position (optional)" type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} />
            <div className="flex gap-2">
              <Button size="sm" onClick={save}>{editId ? <><Check className="mr-1 h-4 w-4" />Save</> : <><Plus className="mr-1 h-4 w-4" />Add</>}</Button>
              {editId && <Button size="sm" variant="ghost" onClick={() => { setEditId(null); setForm(empty); }}><X className="mr-1 h-4 w-4" />Cancel</Button>}
            </div>
          </div>
        )}

        {loading ? (
          <p className="text-center text-muted-foreground">Loading…</p>
        ) : (
          sections.map((s) => (
            <section key={s} className="mb-10">
              <h2 className="mb-4 border-b-2 border-primary pb-2 font-display text-2xl font-semibold text-foreground">{s}</h2>
              <ul className="space-y-4">
                {visible.filter((i) => i.section === s).map((i) => (
                  <li key={i.id} className={i.active ? "" : "opacity-50"}>
                    <div className="flex items-baseline gap-3">
                      <span className="text-lg font-medium text-foreground">{i.name}</span>
                      <span className="flex-1 border-b border-dotted border-muted-foreground/40" />
                      <span className="whitespace-nowrap text-lg font-bold text-primary">{Number(i.price)} EGP</span>
                    </div>
                    {i.description && <p className="mt-1 text-sm text-muted-foreground">{i.description}</p>}
                    {editing && (
                      <div className="mt-2 flex gap-1">
                        <Button size="sm" variant="ghost" className="h-8" onClick={() => startEdit(i)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button size="sm" variant="ghost" className="h-8" onClick={() => toggle(i)}>{i.active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}</Button>
                        <Button size="sm" variant="ghost" className="h-8 text-destructive" onClick={() => remove(i)}><Trash2 className="h-3.5 w-3.5" /></Button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
