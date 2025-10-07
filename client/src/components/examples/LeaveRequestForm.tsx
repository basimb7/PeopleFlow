import { LeaveRequestForm } from "../LeaveRequestForm";

export default function LeaveRequestFormExample() {
  const handleSubmit = (data: any) => {
    console.log("Leave request submitted:", data);
  };

  return (
    <div className="max-w-2xl p-4">
      <LeaveRequestForm onSubmit={handleSubmit} />
    </div>
  );
}
