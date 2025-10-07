import { useState } from "react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X, User } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface LeaveRequest {
  id: string;
  employeeName: string;
  department: string;
  leaveType: string;
  startDate: Date;
  endDate: Date;
  reason: string;
  status: "pending" | "approved" | "rejected";
}

interface AdminLeaveApprovalsProps {
  requests: LeaveRequest[];
  onApprove: (id: string, comment?: string) => void;
  onReject: (id: string, comment: string) => void;
}

export function AdminLeaveApprovals({
  requests,
  onApprove,
  onReject,
}: AdminLeaveApprovalsProps) {
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [action, setAction] = useState<"approve" | "reject" | null>(null);
  const [comment, setComment] = useState("");

  const handleAction = () => {
    if (!selectedRequest || !action) return;

    if (action === "approve") {
      onApprove(selectedRequest.id, comment || undefined);
    } else {
      if (!comment.trim()) return;
      onReject(selectedRequest.id, comment);
    }

    setSelectedRequest(null);
    setAction(null);
    setComment("");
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

  const pendingRequests = requests.filter((r) => r.status === "pending");

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Pending Leave Approvals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Days</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground">
                      No pending requests
                    </TableCell>
                  </TableRow>
                ) : (
                  pendingRequests.map((request) => (
                    <TableRow key={request.id} data-testid={`row-request-${request.id}`}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                            <User className="h-4 w-4" />
                          </div>
                          <span className="font-medium">{request.employeeName}</span>
                        </div>
                      </TableCell>
                      <TableCell>{request.department}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {getLeaveTypeLabel(request.leaveType)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {format(request.startDate, "MMM dd")} - {format(request.endDate, "MMM dd")}
                      </TableCell>
                      <TableCell>{calculateDays(request.startDate, request.endDate)}</TableCell>
                      <TableCell className="max-w-xs truncate">{request.reason}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="default"
                            className="bg-chart-2 hover:bg-chart-2/90"
                            onClick={() => {
                              setSelectedRequest(request);
                              setAction("approve");
                            }}
                            data-testid={`button-approve-${request.id}`}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              setSelectedRequest(request);
                              setAction("reject");
                            }}
                            data-testid={`button-reject-${request.id}`}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog
        open={!!selectedRequest}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedRequest(null);
            setAction(null);
            setComment("");
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {action === "approve" ? "Approve" : "Reject"} Leave Request
            </DialogTitle>
            <DialogDescription>
              {selectedRequest && (
                <>
                  {selectedRequest.employeeName} - {format(selectedRequest.startDate, "PPP")} to{" "}
                  {format(selectedRequest.endDate, "PPP")}
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="comment">
                Comment {action === "reject" && <span className="text-destructive">*</span>}
              </Label>
              <Textarea
                id="comment"
                placeholder={
                  action === "approve"
                    ? "Add optional comment..."
                    : "Please provide reason for rejection..."
                }
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="mt-2"
                data-testid="input-admin-comment"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedRequest(null);
                setAction(null);
                setComment("");
              }}
              data-testid="button-cancel-action"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAction}
              disabled={action === "reject" && !comment.trim()}
              variant={action === "approve" ? "default" : "destructive"}
              data-testid="button-confirm-action"
            >
              {action === "approve" ? "Approve" : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
