import { useState } from "react";
import { LeaveStatsCard } from "@/components/LeaveStatsCard";
import { LeaveHistoryTable } from "@/components/LeaveHistoryTable";
import { HolidayCalendar } from "@/components/HolidayCalendar";
import { Calendar, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function EmployeeDashboard() {
  const [, setLocation] = useLocation();

  // Mock data - TODO: remove mock functionality
  const mockLeaves = [
    {
      id: "1",
      leaveType: "casual",
      startDate: new Date(2024, 11, 20),
      endDate: new Date(2024, 11, 22),
      reason: "Family vacation",
      status: "approved" as const,
    },
    {
      id: "2",
      leaveType: "sick",
      startDate: new Date(2025, 0, 8),
      endDate: new Date(2025, 0, 9),
      reason: "Medical checkup",
      status: "approved" as const,
    },
    {
      id: "3",
      leaveType: "paid",
      startDate: new Date(2025, 1, 1),
      endDate: new Date(2025, 1, 5),
      reason: "Personal work",
      status: "pending" as const,
    },
  ];

  const mockHolidays = [
    {
      id: "1",
      date: new Date(2025, 0, 1),
      name: "New Year's Day",
      description: "Public Holiday",
    },
    {
      id: "2",
      date: new Date(2025, 0, 26),
      name: "Republic Day",
      description: "National Holiday",
    },
    {
      id: "3",
      date: new Date(2025, 2, 14),
      name: "Holi",
      description: "Festival of Colors",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">My Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track your leave balance and history
          </p>
        </div>
        <Button onClick={() => setLocation("/apply")} data-testid="button-apply-leave">
          Apply for Leave
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <LeaveStatsCard
          title="Total Leave"
          value={20}
          icon={Calendar}
          subtitle="Annual allocation"
        />
        <LeaveStatsCard
          title="Available"
          value={12}
          icon={CheckCircle}
          variant="success"
          subtitle="Days remaining"
        />
        <LeaveStatsCard
          title="Used"
          value={6}
          icon={XCircle}
          variant="destructive"
          subtitle="Days taken"
        />
        <LeaveStatsCard
          title="Pending"
          value={2}
          icon={Clock}
          variant="warning"
          subtitle="Awaiting approval"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LeaveHistoryTable leaves={mockLeaves} />
        </div>
        <div>
          <HolidayCalendar holidays={mockHolidays} />
        </div>
      </div>
    </div>
  );
}
