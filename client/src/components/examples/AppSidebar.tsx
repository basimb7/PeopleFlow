import { AppSidebar } from "../app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AppSidebarExample() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <AppSidebar role="employee" />
        <div className="flex-1 p-8">
          <h2 className="text-2xl font-semibold">Main Content Area</h2>
          <p className="text-muted-foreground mt-2">
            This is where the page content would be displayed
          </p>
        </div>
      </div>
    </SidebarProvider>
  );
}
