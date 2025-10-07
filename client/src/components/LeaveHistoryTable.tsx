import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface LeaveRecord {
  id: string;
  leaveType: string;
  startDate: Date;
  endDate: Date;
  reason: string;
  status: "pending" | "approved" | "rejected";
  adminComment?: string;
}

interface LeaveHistoryTableProps {
  leaves: LeaveRecord[];
}

export function LeaveHistoryTable({ leaves }: LeaveHistoryTableProps) {
  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "outline",
      approved: "default",
      rejected: "destructive",
    };

    const colors: Record<string, string> = {
      pending: "bg-chart-3/10 text-chart-3 border-chart-3/20",
      approved: "bg-chart-2/10 text-chart-2 border-chart-2/20",
      rejected: "bg-destructive/10 text-destructive border-destructive/20",
    };

    return (
      <Badge 
        variant={variants[status] || "default"} 
        className={colors[status]}
        data-testid={`badge-status-${status}`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getLeaveTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      casual: "Casual Leave",
      sick: "Sick Leave",
      paid: "Paid Leave",
    };
    return labels[type] || type;
  };

  const calculateDays = (start: Date, end: Date) => {
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return days;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leave History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaves.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    No leave records found
                  </TableCell>
                </TableRow>
              ) : (
                leaves.map((leave) => (
                  <TableRow key={leave.id} data-testid={`row-leave-${leave.id}`}>
                    <TableCell className="font-medium">
                      {getLeaveTypeLabel(leave.leaveType)}
                    </TableCell>
                    <TableCell>{format(leave.startDate, "PP")}</TableCell>
                    <TableCell>{format(leave.endDate, "PP")}</TableCell>
                    <TableCell>{calculateDays(leave.startDate, leave.endDate)}</TableCell>
                    <TableCell className="max-w-xs truncate">{leave.reason}</TableCell>
                    <TableCell>{getStatusBadge(leave.status)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
