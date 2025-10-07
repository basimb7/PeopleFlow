import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface LeaveStatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  subtitle?: string;
  variant?: "default" | "success" | "warning" | "destructive";
}

export function LeaveStatsCard({
  title,
  value,
  icon: Icon,
  subtitle,
  variant = "default",
}: LeaveStatsCardProps) {
  const colorClass = {
    default: "text-primary",
    success: "text-chart-2",
    warning: "text-chart-3",
    destructive: "text-destructive",
  }[variant];

  return (
    <Card data-testid={`card-stats-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${colorClass}`} />
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-semibold ${colorClass}`} data-testid={`text-stats-${title.toLowerCase().replace(/\s+/g, "-")}`}>
          {value}
        </div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
}
