import { LeaveHistoryTable } from "../LeaveHistoryTable";

export default function LeaveHistoryTableExample() {
  const mockLeaves = [
    {
      id: "1",
      leaveType: "casual",
      startDate: new Date(2025, 0, 15),
      endDate: new Date(2025, 0, 17),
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

  return (
    <div className="p-4">
      <LeaveHistoryTable leaves={mockLeaves} />
    </div>
  );
}
