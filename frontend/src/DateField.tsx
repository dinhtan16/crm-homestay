"use client";

import { useId, useState } from "react";
import { format, parseISO } from "date-fns";
import { vi } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import { Button } from "./components/ui/button";
import { Calendar } from "./components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./components/ui/popover";

export default function DateField({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: string;
  min: string;
  onChange: (day: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const selected = value ? parseISO(value) : undefined;
  const minimum = min ? parseISO(min) : undefined;
  return (
    <div className="date-field">
      <span id={`${id}-label`} className="date-label">
        {label}
      </span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            className={`date-trigger${value ? " has-value" : ""}`}
            aria-labelledby={`${id}-label ${id}-value`}
          >
            <span id={`${id}-value`}>
              {selected
                ? format(selected, "dd/MM/yyyy", { locale: vi })
                : "Chọn ngày"}
            </span>
            <CalendarDays size={20} aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent aria-label={`Chọn ${label.toLowerCase()}`}>
          <p className="calendar-heading">{label}</p>
          <Calendar
            mode="single"
            selected={selected}
            defaultMonth={selected || minimum}
            disabled={minimum ? { before: minimum } : undefined}
            startMonth={minimum}
            autoFocus
            onSelect={(date) => {
              if (date) {
                onChange(format(date, "yyyy-MM-dd"));
                setOpen(false);
              }
            }}
          />
          <p className="calendar-hint">
            {minimum
              ? `Từ ${format(minimum, "dd/MM/yyyy")}`
              : "Chọn ngày cho chuyến nghỉ của bạn"}
          </p>
        </PopoverContent>
      </Popover>
    </div>
  );
}
