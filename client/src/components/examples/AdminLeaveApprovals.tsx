import { AdminLeaveApprovals } from "../AdminLeaveApprovals";

export default function AdminLeaveApprovalsExample() {
  const mockRequests = [
    {
      id: "1",
      employeeName: "John Smith",
      department: "Engineering",
      leaveType: "casual",
      startDate: new Date(2025, 1, 1),
      endDate: new Date(2025, 1, 3),
      reason: "Family vacation",
      status: "pending" as const,
    },
    {
      id: "2",
      employeeName: "Sarah Johnson",
      department: "Marketing",
      leaveType: "sick",
      startDate: new Date(2025, 1, 5),
      endDate: new Date(2025, 1, 6),
      reason: "Medical appointment",
      status: "pending" as const,
    },
  ];

  const handleApprove = (id: string, comment?: string) => {
    console.log("Approved leave request:", id, comment);
  };

  const handleReject = (id: string, comment: string) => {
    console.log("Rejected leave request:", id, comment);
  };

  return (
    <div className="p-4">
      <AdminLeaveApprovals
        requests={mockRequests}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
