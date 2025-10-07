import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays } from "lucide-react";
import { format } from "date-fns";

interface Holiday {
  id: string;
  date: Date;
  name: string;
  description?: string;
}

interface HolidayCalendarProps {
  holidays: Holiday[];
}

export function HolidayCalendar({ holidays }: HolidayCalendarProps) {
  const sortedHolidays = [...holidays].sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5" />
          Company Holidays
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sortedHolidays.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No holidays scheduled
          </p>
        ) : (
          <div className="space-y-3">
            {sortedHolidays.map((holiday) => (
              <div
                key={holiday.id}
                className="flex items-start justify-between gap-4 p-3 rounded-md bg-muted/50 hover-elevate"
                data-testid={`holiday-${holiday.id}`}
              >
                <div className="flex-1">
                  <div className="font-medium">{holiday.name}</div>
                  {holiday.description && (
                    <div className="text-sm text-muted-foreground mt-1">
                      {holiday.description}
                    </div>
                  )}
                </div>
                <Badge variant="outline" className="shrink-0">
                  {format(holiday.date, "MMM dd, yyyy")}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
