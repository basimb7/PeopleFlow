import { HolidayCalendar } from "../HolidayCalendar";

export default function HolidayCalendarExample() {
  const mockHolidays = [
    {
      id: "1",
      date: new Date(2025, 0, 1),
      name: "New Year's Day",
      description: "Public Holiday",
    },
    {
      id: "2",
      date: new Date(2025, 0, 26),
      name: "Republic Day",
      description: "National Holiday",
    },
    {
      id: "3",
      date: new Date(2025, 2, 14),
      name: "Holi",
      description: "Festival of Colors",
    },
    {
      id: "4",
      date: new Date(2025, 7, 15),
      name: "Independence Day",
      description: "National Holiday",
    },
  ];

  return (
    <div className="max-w-md p-4">
      <HolidayCalendar holidays={mockHolidays} />
    </div>
  );
}
