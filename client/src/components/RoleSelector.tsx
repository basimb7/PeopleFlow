import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, User } from "lucide-react";

interface RoleSelectorProps {
  onSelectRole: (role: "employee" | "admin") => void;
}

export function RoleSelector({ onSelectRole }: RoleSelectorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold mb-2">Leave Management System</h1>
          <p className="text-muted-foreground">
            Select your role to continue
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="hover-elevate cursor-pointer" onClick={() => onSelectRole("employee")}>
            <CardHeader>
              <div className="h-12 w-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                <User className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Employee</CardTitle>
              <CardDescription>
                Access employee dashboard to apply for leave and track your requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" data-testid="button-select-employee">
                Continue as Employee
              </Button>
            </CardContent>
          </Card>

          <Card className="hover-elevate cursor-pointer" onClick={() => onSelectRole("admin")}>
            <CardHeader>
              <div className="h-12 w-12 rounded-md bg-chart-2/10 flex items-center justify-center mb-4">
                <LayoutDashboard className="h-6 w-6 text-chart-2" />
              </div>
              <CardTitle>Admin / HR</CardTitle>
              <CardDescription>
                Access admin dashboard to manage leave requests and approvals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-chart-2 hover:bg-chart-2/90" data-testid="button-select-admin">
                Continue as Admin
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
