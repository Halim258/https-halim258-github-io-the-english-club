import { useState } from "react";
import { CalendarDays, Users, Clock, DollarSign, Settings, MessageCircle, UserPlus, BarChart3, UserCog, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import StudentAnswersReview from "@/components/teacher/StudentAnswersReview";
import TeacherEnrollments from "@/components/teacher/TeacherEnrollments";
import CohortAnalytics from "@/components/analytics/CohortAnalytics";
import TeacherStudentProgress from "@/components/teacher/TeacherStudentProgress";
import TeacherGroupsOverview from "@/components/teacher/TeacherGroupsOverview";

const TABS = [
  { id: "overview", label: "My Groups", icon: Users },
  { id: "progress", label: "Student Progress", icon: Activity },
  { id: "enrollments", label: "Enrollments", icon: UserPlus },
  { id: "answers", label: "Student Answers", icon: MessageCircle },
  { id: "analytics", label: "Cohort Analytics", icon: BarChart3 },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div className="container mx-auto px-4 py-6 md:py-10 pb-24 md:pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl md:text-3xl font-semibold">Teacher Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your schedule, students, and earnings.</p>
        </div>
        <Button asChild className="gap-1.5 self-start sm:self-auto">
          <Link to="/profile">
            <UserCog className="h-4 w-4" /> Edit profile
          </Link>
        </Button>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 overflow-x-auto border-b scrollbar-none">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`-mb-px flex min-h-11 items-center gap-2 whitespace-nowrap border-b-2 px-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="h-4 w-4" /> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="mt-6">
          <TeacherGroupsOverview />
        </div>
      )}

      {activeTab === "progress" && (
        <div className="mt-6">
          <TeacherStudentProgress />
        </div>
      )}

      {activeTab === "enrollments" && (
        <div className="mt-6">
          <TeacherEnrollments />
        </div>
      )}

      {activeTab === "answers" && (
        <div className="mt-6">
          <StudentAnswersReview />
        </div>
      )}

      {activeTab === "analytics" && (
        <div className="mt-6">
          <CohortAnalytics />
        </div>
      )}
    </div>
  );
}
