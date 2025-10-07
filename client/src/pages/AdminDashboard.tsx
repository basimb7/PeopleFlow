import { LeaveStatsCard } from "@/components/LeaveStatsCard";
import { Calendar, CheckCircle, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  // Mock data - TODO: remove mock functionality
  const recentActivity = [
    {
      id: "1",
      employee: "John Smith",
      action: "applied for Casual Leave",
      time: "2 hours ago",
    },
    {
      id: "2",
      employee: "Sarah Johnson",
      action: "applied for Sick Leave",
      time: "5 hours ago",
    },
    {
      id: "3",
      employee: "Mike Wilson",
      action: "leave request approved",
      time: "1 day ago",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage leave requests and team availability
          </p>
        </div>
        <Button onClick={() => setLocation("/admin/approvals")} data-testid="button-view-approvals">
          View Pending Approvals
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <LeaveStatsCard
          title="Pending Requests"
          value={5}
          icon={Clock}
          variant="warning"
          subtitle="Awaiting action"
        />
        <LeaveStatsCard
          title="Team Members"
          value={24}
          icon={Users}
          subtitle="Total employees"
        />
        <LeaveStatsCard
          title="On Leave Today"
          value={3}
          icon={Calendar}
          variant="destructive"
          subtitle="Out of office"
        />
        <LeaveStatsCard
          title="Approved This Month"
          value={18}
          icon={CheckCircle}
          variant="success"
          subtitle="Leave requests"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start justify-between p-3 rounded-md bg-muted/50 hover-elevate"
                  data-testid={`activity-${activity.id}`}
                >
                  <div>
                    <div className="font-medium">{activity.employee}</div>
                    <div className="text-sm text-muted-foreground">
                      {activity.action}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground shrink-0">
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Availability</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Available</span>
                <span className="font-semibold">21</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">On Leave</span>
                <span className="font-semibold">3</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Pending Requests</span>
                <span className="font-semibold">5</span>
              </div>
              <div className="pt-4 border-t">
                <div className="text-sm text-muted-foreground mb-2">
                  Availability Rate
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-chart-2 h-2 rounded-full"
                    style={{ width: "87.5%" }}
                  ></div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">87.5%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
