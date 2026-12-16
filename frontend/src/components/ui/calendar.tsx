"use client";

import { DayPicker } from "react-day-picker";
import { vi } from "react-day-picker/locale";
import { cn } from "../../lib/utils";

export function Calendar({
  className,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      locale={vi}
      showOutsideDays={showOutsideDays}
      className={cn("ui-calendar", className)}
      labels={{
        labelNext: () => "Tháng sau",
        labelPrevious: () => "Tháng trước",
      }}
      {...props}
    />
  );
}
