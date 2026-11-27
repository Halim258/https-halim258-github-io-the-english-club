import { useState, useMemo } from "react";
import { Users2, Plus, Search, Pencil, Trash2, GraduationCap, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import GroupDetailSheet, { GroupRow, StudentRow } from "./GroupDetailSheet";
import { groupName } from "@/lib/group-label";
import { receiptCoversMonth } from "@/data/receipt-items";

interface Props {
  groups: GroupRow[];
  employees: { id: string; legacy_id: number | null; name: string; position: string }[];
  students?: StudentRow[];
  receipts?: any[];
  onRefresh: () => void;
}

const emptyForm = { name: "", level: "", days: "", start_time: "", end_time: "", teacher_employee_id: "" };

const WEEK_DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"] as const;

const parseDays = (value: string) =>
  value.split(",").map(s => s.trim()).filter(Boolean);

const formatDays = (list: string[]) =>
  WEEK_DAYS.filter(d => list.includes(d)).join(", ");

export default function AdminGroups({ groups, employees, students = [], receipts = [], onRefresh }: Props) {
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkTeacher, setBulkTeacher] = useState("");
  const [bulkBusy, setBulkBusy] = useState(false);
  const { toast } = useToast();

  const teachers = employees.filter(e => e.position === "teacher");

  const teacherOf = (g: GroupRow) => {
    if (g.teacher_employee_id) return employees.find(e => e.id === g.teacher_employee_id)?.name || "Unknown";
    if (g.teacher_name) return g.teacher_name;
    if (g.teacher_id) return employees.find(e => e.legacy_id === g.teacher_id)?.name || `Teacher #${g.teacher_id}`;
    return "No teacher";
  };

  const countOf = (g: GroupRow) => students.filter(s => s.school_group_id === g.id).length;

  const filtered = useMemo(() => {
    if (!search) return groups;
    const q = search.toLowerCase();
    return groups.filter(g => (g.name || "").toLowerCase().includes(q) || (g.level || "").toLowerCase().includes(q) || teacherOf(g).toLowerCase().includes(q) || String(g.legacy_id || "").includes(q));
  }, [groups, search, employees, students]);

  const payload = () => {
    const emp = teachers.find(e => e.id === form.teacher_employee_id);
    return {
      name: form.name.trim() || null,
      level: form.level || null, days: form.days || null,
      start_time: form.start_time || null, end_time: form.end_time || null,
      teacher_employee_id: emp?.id ?? null,
      teacher_id: emp?.legacy_id ?? null,
      teacher_name: emp?.name ?? null,
    };
  };

  const handleAdd = async () => {
    const nextLegacy = Math.max(0, ...groups.map(g => g.legacy_id || 0)) + 1;
    const { error } = await supabase.from("school_groups").insert({ ...payload(), legacy_id: nextLegacy });
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else { toast({ title: "Group added" }); setForm(emptyForm); setAddOpen(false); onRefresh(); }
  };

  const openEdit = (g: GroupRow) => {
    setEditId(g.id);
    setForm({
      name: g.name || "", level: g.level || "", days: g.days || "",
      start_time: g.start_time || "", end_time: g.end_time || "",
      teacher_employee_id: g.teacher_employee_id || employees.find(e => e.legacy_id === g.teacher_id)?.id || "",
    });
    setEditOpen(true);
  };

  const handleEdit = async () => {
    if (!editId) return;
    const { error } = await supabase.from("school_groups").update(payload()).eq("id", editId);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else { toast({ title: "Group updated" }); setEditOpen(false); setEditId(null); setForm(emptyForm); onRefresh(); }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("school_groups").delete().eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else { toast({ title: "Group deleted" }); onRefresh(); }
  };

  const toggleOne = (id: string) =>
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const bulkDelete = async () => {
    if (!selectedIds.length) return;
    setBulkBusy(true);
    await supabase.from("school_students").update({ school_group_id: null, group_id: null }).in("school_group_id", selectedIds);
    const { error } = await supabase.from("school_groups").delete().in("id", selectedIds);
    setBulkBusy(false);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else { toast({ title: `${selectedIds.length} group(s) deleted` }); setSelectedIds([]); onRefresh(); }
  };

  const bulkSetTeacher = async () => {
    if (!selectedIds.length) return;
    const emp = teachers.find(t => t.id === bulkTeacher);
    setBulkBusy(true);
    const { error } = await supabase.from("school_groups").update({
      teacher_employee_id: emp?.id ?? null, teacher_id: emp?.legacy_id ?? null, teacher_name: emp?.name ?? null,
    }).in("id", selectedIds);
    setBulkBusy(false);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else { toast({ title: `${selectedIds.length} group(s) updated` }); setSelectedIds([]); setBulkTeacher(""); onRefresh(); }
  };

  const formFields = (
    <div className="space-y-3">
      <div><Label>Group name</Label><Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Morning General" /></div>
      <div><Label>Level</Label><Input value={form.level} onChange={e => setForm({...form, level: e.target.value})} placeholder="A1, B2..." /></div>
      <div>
        <Label>Days</Label>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {WEEK_DAYS.map(d => {
            const list = parseDays(form.days);
            const on = list.includes(d);
            return (
              <button key={d} type="button"
                onClick={() => setForm({ ...form, days: formatDays(on ? list.filter(x => x !== d) : [...list, d]) })}
                className={`min-h-[36px] rounded-md border px-3 text-xs font-medium transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-muted"}`}>
                {d}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Start Time</Label>
          <Input type="time" step={900} value={form.start_time} onChange={e => setForm({...form, start_time: e.target.value})} />
        </div>
        <div>
          <Label>End Time</Label>
          <Input type="time" step={900} value={form.end_time} onChange={e => setForm({...form, end_time: e.target.value})} />
        </div>
      </div>
      {form.start_time && form.end_time && (
        <p className="text-xs text-muted-foreground">
          {form.days || "No days chosen"} · {form.start_time} – {form.end_time}
        </p>
      )}
      <div>
        <Label>Teacher</Label>
        <select value={form.teacher_employee_id} onChange={e => setForm({...form, teacher_employee_id: e.target.value})}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          <option value="">No teacher</option>
          {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>
    </div>
  );

  const [waitMonth, setWaitMonth] = useState(() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; });
  const paidNow = useMemo(() => {
    const set = new Set<string>();
    receipts.forEach((r: any) => { if (r.student_record_id && receiptCoversMonth(r, `${waitMonth}-01`)) set.add(r.student_record_id); });
    return set;
  }, [receipts, waitMonth]);
  const waiting = useMemo(() => students
    .filter(s => !s.school_group_id && (s.student_number ?? 0) >= 2501 && s.status !== "revoked" && paidNow.has(s.id))
    .sort((a, b) => (a.student_number ?? 0) - (b.student_number ?? 0)), [students, paidNow]);

  const assignWaiting = async (studentId: string, groupId: string) => {
    if (!groupId) return;
    const g = groups.find(x => x.id === groupId);
    const { error } = await supabase.from("school_students")
      .update({ school_group_id: groupId, group_id: g?.legacy_id ?? null }).eq("id", studentId);
    if (error) toast({ title: "Could not assign", description: error.message, variant: "destructive" });
    else { toast({ title: `Added to ${groupName(g)}` }); onRefresh(); }
  };

  const openGroup = groups.find(g => g.id === openGroupId) || null;

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Users2 className="h-5 w-5 text-primary" />
          <span className="font-semibold">{groups.length} Groups</span>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 w-48" />
          </div>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild><Button size="sm" onClick={() => setForm(emptyForm)}><Plus className="h-4 w-4 mr-1" /> Add Group</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Add Group</DialogTitle></DialogHeader>
              {formFields}
              <Button onClick={handleAdd} className="w-full mt-2">Add Group</Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit Group</DialogTitle></DialogHeader>
          {formFields}
          <Button onClick={handleEdit} className="w-full mt-2">Save Changes</Button>
        </DialogContent>
      </Dialog>

      {filtered.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
            <input type="checkbox" className="h-4 w-4 accent-primary"
              checked={selectedIds.length > 0 && filtered.every(g => selectedIds.includes(g.id))}
              onChange={e => setSelectedIds(e.target.checked ? filtered.map(g => g.id) : [])} />
            Select all
          </label>
          {selectedIds.length > 0 && (
            <>
              <span className="text-xs font-semibold">{selectedIds.length} selected</span>
              <select value={bulkTeacher} onChange={e => setBulkTeacher(e.target.value)} disabled={bulkBusy}
                className="h-9 rounded-md border border-input bg-background px-2 text-xs">
                <option value="">Set teacher…</option>
                {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <Button size="sm" variant="outline" disabled={bulkBusy} onClick={bulkSetTeacher}>Apply teacher</Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm" variant="ghost" disabled={bulkBusy} className="text-destructive hover:text-destructive">
                    <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete selected
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete {selectedIds.length} groups</AlertDialogTitle>
                    <AlertDialogDescription>Students stay in the system but lose these groups.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={bulkDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <button onClick={() => setSelectedIds([])} className="text-xs text-muted-foreground hover:underline">Clear</button>
            </>
          )}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(g => (
          <div key={g.id} onClick={() => setOpenGroupId(g.id)}
            className={`rounded-xl border bg-card p-4 shadow-soft hover:shadow-md hover:border-primary/50 transition-all cursor-pointer ${selectedIds.includes(g.id) ? "border-primary ring-1 ring-primary/40" : ""}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-2 text-xs font-bold uppercase text-primary">
                <input type="checkbox" className="h-4 w-4 accent-primary" checked={selectedIds.includes(g.id)}
                  onClick={e => e.stopPropagation()} onChange={() => toggleOne(g.id)} aria-label="Select group" />
                {g.level || "Group"}
              </span>
              <span className="text-[10px] text-muted-foreground">#{g.legacy_id ?? "—"}</span>
            </div>
            <p className="font-display text-lg font-bold leading-tight mb-1">{groupName(g)}</p>
            <p className="text-sm flex items-center gap-1.5"><GraduationCap className="h-3.5 w-3.5 text-muted-foreground" /> {teacherOf(g)}</p>
            <p className="text-sm flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-muted-foreground" /> {countOf(g)} students</p>
            <p className="text-sm"><span className="text-muted-foreground">Days:</span> {g.days || "—"}</p>
            <p className="text-sm"><span className="text-muted-foreground">Time:</span> {g.start_time || "—"} - {g.end_time || "—"}</p>
            <div className="flex gap-1 mt-3 border-t pt-2" onClick={e => e.stopPropagation()}>
              <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setOpenGroupId(g.id)}>Open</Button>
              <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => openEdit(g)}>
                <Pencil className="h-3 w-3 mr-1" /> Edit
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-7 text-xs text-destructive hover:text-destructive"><Trash2 className="h-3 w-3 mr-1" /> Delete</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader><AlertDialogTitle>Delete Group</AlertDialogTitle><AlertDialogDescription>Delete {groupName(g)}? Students stay in the system but lose this group.</AlertDialogDescription></AlertDialogHeader>
                  <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDelete(g.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction></AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <p className="font-semibold flex items-center gap-2 mb-2">
          <Users className="h-4 w-4 text-primary" /> Waiting list ({waiting.length})
          <span className="text-xs font-normal text-muted-foreground">from receipt 2501, no group, paid for</span>
          <input type="month" aria-label="Waiting list month" value={waitMonth} onChange={e => e.target.value && setWaitMonth(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-2 text-sm font-normal" />
        </p>
        {waiting.length === 0 ? (
          <p className="text-sm text-muted-foreground rounded-xl border p-4">No paid students without a group for this month.</p>
        ) : (
          <div className="rounded-xl border divide-y overflow-hidden">
            {waiting.map(s => (
              <div key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">#{s.student_number} · {s.name}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {s.phone_number || "—"} · {paidNow.has(s.id)
                      ? <span className="text-emerald-600">paid for this month</span>
                      : <span className="text-destructive">not paid this month</span>}
                  </p>
                </div>
                <select defaultValue="" onChange={e => assignWaiting(s.id, e.target.value)}
                  className="h-9 rounded-md border border-input bg-background px-2 text-xs sm:w-56">
                  <option value="">Assign to group…</option>
                  {groups.map(g => <option key={g.id} value={g.id}>{groupName(g)}</option>)}
                </select>
              </div>
            ))}
          </div>
        )}
      </div>

      <GroupDetailSheet
        group={openGroup}
        employees={employees}
        students={students}
        receipts={receipts}
        onOpenChange={(open) => { if (!open) setOpenGroupId(null); }}
        onRefresh={onRefresh}
      />
    </div>
  );
}
