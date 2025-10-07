import { LeaveStatsCard } from "../LeaveStatsCard";
import { Calendar, CheckCircle, Clock, XCircle } from "lucide-react";

export default function LeaveStatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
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
  );
}
