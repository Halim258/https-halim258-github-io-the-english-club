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
    <div className="container mx-auto px-4 py-10">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Manage your schedule, students, and earnings.</p>
        </div>
        <Link to="/profile">
          <Button variant="outline" size="sm" className="rounded-full gap-1.5">
            <UserCog className="h-3.5 w-3.5" /> Edit profile
          </Button>
        </Link>
      </div>

      {/* Tab pills */}
      <div className="flex gap-2 mt-6 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:text-foreground border"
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
