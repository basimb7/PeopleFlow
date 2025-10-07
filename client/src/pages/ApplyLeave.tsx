import { LeaveRequestForm } from "@/components/LeaveRequestForm";
import { LeaveStatsCard } from "@/components/LeaveStatsCard";
import { Calendar, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function ApplyLeave() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = async (data: any) => {
    console.log("Leave request submitted:", data);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Leave Request Submitted",
      description: "Your leave request has been submitted for approval.",
    });

    // Redirect to dashboard after submission
    setTimeout(() => {
      setLocation("/");
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Apply for Leave</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Submit your leave request for approval
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <LeaveStatsCard
          title="Casual Leave"
          value={8}
          icon={Calendar}
          subtitle="Available"
          variant="success"
        />
        <LeaveStatsCard
          title="Sick Leave"
          value={6}
          icon={Calendar}
          subtitle="Available"
          variant="success"
        />
        <LeaveStatsCard
          title="Paid Leave"
          value={4}
          icon={CheckCircle}
          subtitle="Available"
          variant="success"
        />
      </div>

      <div className="max-w-2xl">
        <LeaveRequestForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
