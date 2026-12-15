import { useEffect, useState } from "react";
import { Award, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { generateCourseCertificate } from "@/lib/generate-course-certificate";

interface Cert { id: string; receipt_number: number; student_name: string; title: string; issued_at: string }

export default function MyCertificates() {
  const [certs, setCerts] = useState<Cert[]>([]);
  useEffect(() => {
    supabase.rpc("get_my_certificates" as any).then(({ data }) => setCerts((data as Cert[]) || []));
  }, []);
  if (!certs.length) return null;
  return (
    <div className="mb-6 rounded-xl border bg-card p-5">
      <h3 className="mb-3 flex items-center gap-2 text-base font-semibold"><Award className="h-4 w-4 text-primary" /> My certificates</h3>
      <div className="space-y-2">
        {certs.map((c) => (
          <div key={c.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{c.title}</p>
              <p className="text-xs text-muted-foreground">Receipt #{c.receipt_number}</p>
            </div>
            <Button size="sm" variant="outline" onClick={() => generateCourseCertificate({
              courseName: c.title, studentName: c.student_name || "Student",
              lessonsCompleted: 0, totalLessons: 0,
              date: new Date(c.issued_at || Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
            })}>
              <Download className="me-1.5 h-4 w-4" /> Download
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
