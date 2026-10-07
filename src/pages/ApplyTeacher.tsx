import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { CheckCircle2, GraduationCap, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const normalizeDigits = (s: string) =>
  s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().regex(/^\+?[0-9 ]{7,20}$/, "Please enter a valid phone number"),
  subjects: z.string().trim().min(2, "Tell us what you can teach").max(300),
  experience_years: z.coerce.number().int().min(0).max(60),
  qualifications: z.string().trim().max(1000).optional(),
  availability: z.string().trim().max(300).optional(),
  teaching_mode: z.enum(["in_person", "online", "both"]),
  about: z.string().trim().max(2000).optional(),
  cv_link: z.union([z.literal(""), z.string().trim().url("Link must start with https://").max(500)]).optional(),
});

const empty = { full_name: "", email: "", phone: "", subjects: "", experience_years: "0", qualifications: "", availability: "", teaching_mode: "both", about: "", cv_link: "" };

export default function ApplyTeacher() {
  const { user } = useAuth();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof empty, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ ...form, phone: normalizeDigits(form.phone), experience_years: normalizeDigits(form.experience_years) });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[String(i.path[0])] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSending(true);
    const d = parsed.data;
    const { error } = await supabase.from("teacher_applications").insert({
      user_id: user?.id ?? null,
      full_name: d.full_name, email: d.email, phone: d.phone, subjects: d.subjects,
      experience_years: d.experience_years, teaching_mode: d.teaching_mode,
      qualifications: d.qualifications || null, availability: d.availability || null,
      about: d.about || null, cv_link: d.cv_link || null,
    });
    setSending(false);
    if (error) { toast.error("Could not send your application. Please try again."); return; }
    setDone(true);
  };

  const field = (k: keyof typeof empty, label: string, props: React.ComponentProps<typeof Input> = {}) => (
    <div className="space-y-1.5">
      <Label htmlFor={k}>{label}</Label>
      <Input id={k} value={form[k]} onChange={(e) => set(k, e.target.value)} className="h-11" {...props} />
      {errors[k] && <p className="text-sm text-destructive">{errors[k]}</p>}
    </div>
  );

  if (done) {
    return (
      <div className="container max-w-xl py-20 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
        <h1 className="mt-4 font-display text-3xl">Thank you for applying</h1>
        <p className="mt-3 text-muted-foreground">We received your application and will contact you soon by phone or email.</p>
        <p className="mt-1 text-muted-foreground" dir="rtl">شكراً لتقديمك، سنتواصل معك قريباً.</p>
        <Link to="/"><Button className="mt-8" size="lg">Back to home</Button></Link>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-12">
      <div className="text-center">
        <GraduationCap className="mx-auto h-10 w-10 text-destructive" />
        <h1 className="mt-3 font-display text-3xl md:text-4xl">Apply as a Teacher</h1>
        <p className="mt-2 text-muted-foreground">Join The English Club Alexandria. Fill in your details and our team will get back to you.</p>
        <p className="text-sm text-muted-foreground" dir="rtl">قدّم للتدريس معنا</p>
      </div>
      <form onSubmit={submit} className="mt-8 space-y-5 rounded-md border border-border bg-card p-6 md:p-8">
        <div className="grid gap-5 md:grid-cols-2">
          {field("full_name", "Full name *", { autoComplete: "name", maxLength: 100 })}
          {field("phone", "Phone / WhatsApp *", { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 20 })}
          {field("email", "Email *", { type: "email", autoComplete: "email", maxLength: 255 })}
          {field("experience_years", "Years of teaching experience", { type: "number", min: 0, max: 60 })}
        </div>
        {field("subjects", "What can you teach? *", { placeholder: "e.g. General English, IELTS, Kids, Italian", maxLength: 300 })}
        <div className="space-y-1.5">
          <Label>How would you like to teach?</Label>
          <div className="grid grid-cols-3 gap-2">
            {([["in_person", "In the club"], ["online", "Online"], ["both", "Both"]] as const).map(([v, l]) => (
              <Button key={v} type="button" variant={form.teaching_mode === v ? "default" : "outline"} className="h-11" onClick={() => set("teaching_mode", v)}>{l}</Button>
            ))}
          </div>
        </div>
        {field("availability", "Availability", { placeholder: "e.g. Weekday evenings, Saturdays", maxLength: 300 })}
        <div className="space-y-1.5">
          <Label htmlFor="qualifications">Qualifications & certificates</Label>
          <Textarea id="qualifications" value={form.qualifications} onChange={(e) => set("qualifications", e.target.value)} maxLength={1000} placeholder="e.g. CELTA, TEFL, BA in English" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="about">Tell us about yourself</Label>
          <Textarea id="about" rows={5} value={form.about} onChange={(e) => set("about", e.target.value)} maxLength={2000} />
        </div>
        {field("cv_link", "Link to your CV or intro video (optional)", { type: "url", placeholder: "https://", maxLength: 500 })}
        <Button type="submit" size="lg" variant="destructive" className="w-full h-12" disabled={sending}>
          {sending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Send application
        </Button>
      </form>
    </div>
  );
}
