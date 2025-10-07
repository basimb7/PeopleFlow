import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { RoleSelector } from "@/components/RoleSelector";
import EmployeeDashboard from "@/pages/EmployeeDashboard";
import ApplyLeave from "@/pages/ApplyLeave";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminApprovals from "@/pages/AdminApprovals";

function Router({ role }: { role: "employee" | "admin" | null }) {
  if (!role) {
    return null;
  }

  return (
    <Switch>
      {role === "employee" ? (
        <>
          <Route path="/" component={EmployeeDashboard} />
          <Route path="/apply" component={ApplyLeave} />
        </>
      ) : (
        <>
          <Route path="/admin" component={AdminDashboard} />
          <Route path="/admin/approvals" component={AdminApprovals} />
        </>
      )}
    </Switch>
  );
}

function App() {
  const [role, setRole] = useState<"employee" | "admin" | null>(null);

  const handleSelectRole = (selectedRole: "employee" | "admin") => {
    setRole(selectedRole);
  };

  const handleResetRole = () => {
    setRole(null);
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          {!role ? (
            <RoleSelector onSelectRole={handleSelectRole} />
          ) : (
            <SidebarProvider style={style as React.CSSProperties}>
              <div className="flex h-screen w-full">
                <AppSidebar role={role} />
                <div className="flex flex-col flex-1">
                  <header className="flex items-center justify-between p-4 border-b">
                    <div className="flex items-center gap-4">
                      <SidebarTrigger data-testid="button-sidebar-toggle" />
                      <div className="text-sm text-muted-foreground">
                        {role === "admin" ? "Admin Portal" : "Employee Portal"}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleResetRole}
                        className="text-sm text-muted-foreground hover:text-foreground"
                        data-testid="button-switch-role"
                      >
                        Switch Role
                      </button>
                      <ThemeToggle />
                    </div>
                  </header>
                  <main className="flex-1 overflow-auto p-6">
                    <Router role={role} />
                  </main>
                </div>
              </div>
            </SidebarProvider>
          )}
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
