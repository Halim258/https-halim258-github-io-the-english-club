import AdminNewSignups from "@/components/admin/AdminNewSignups";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function AdminPendingApprovals() {
  return (
    <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8 pb-24 md:pb-8">
      <div className="mb-6 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <Link
            to="/admin"
            className="inline-flex min-h-10 items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> Back to admin
          </Link>
          <h1 className="text-2xl md:text-3xl font-semibold flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 shrink-0 text-primary" />
            Pending Access Approvals
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Users waiting to join the English Club. Approve to enroll them as students, or deny to reject their request.
          </p>
        </div>
      </div>
      <AdminNewSignups />
    </div>
  );
}