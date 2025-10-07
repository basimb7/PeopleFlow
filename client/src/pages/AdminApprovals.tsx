import { useState } from "react";
import { AdminLeaveApprovals } from "@/components/AdminLeaveApprovals";
import { useToast } from "@/hooks/use-toast";

export default function AdminApprovals() {
  const { toast } = useToast();

  // Mock data - TODO: remove mock functionality
  const [requests, setRequests] = useState<Array<{
    id: string;
    employeeName: string;
    department: string;
    leaveType: string;
    startDate: Date;
    endDate: Date;
    reason: string;
    status: "pending" | "approved" | "rejected";
  }>>([
    {
      id: "1",
      employeeName: "John Smith",
      department: "Engineering",
      leaveType: "casual",
      startDate: new Date(2025, 1, 1),
      endDate: new Date(2025, 1, 3),
      reason: "Family vacation",
      status: "pending",
    },
    {
      id: "2",
      employeeName: "Sarah Johnson",
      department: "Marketing",
      leaveType: "sick",
      startDate: new Date(2025, 1, 5),
      endDate: new Date(2025, 1, 6),
      reason: "Medical appointment",
      status: "pending",
    },
    {
      id: "3",
      employeeName: "Mike Wilson",
      department: "Sales",
      leaveType: "paid",
      startDate: new Date(2025, 1, 10),
      endDate: new Date(2025, 1, 15),
      reason: "Personal work",
      status: "pending",
    },
  ]);

  const handleApprove = (id: string, comment?: string) => {
    console.log("Approved leave request:", id, comment);
    
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: "approved" } : req
      )
    );

    toast({
      title: "Leave Approved",
      description: "The leave request has been approved successfully.",
    });
  };

  const handleReject = (id: string, comment: string) => {
    console.log("Rejected leave request:", id, comment);
    
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: "rejected" } : req
      )
    );

    toast({
      title: "Leave Rejected",
      description: "The leave request has been rejected.",
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Leave Approvals</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review and approve pending leave requests
        </p>
      </div>

      <AdminLeaveApprovals
        requests={requests}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
