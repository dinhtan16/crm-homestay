"use client";

import { useId, useState } from "react";
import { format, parseISO } from "date-fns";
import { vi } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import { Input } from "./components/ui/input";
import { isDate } from "./lib/booking";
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
  const [manual, setManual] = useState("");
  const [error, setError] = useState("");
  const id = useId();
  const selected = value ? parseISO(value) : undefined;
  const minimum = min ? parseISO(min) : undefined;
  return (
    <div className="date-field">
      <span id={`${id}-label`} className="date-label">
        {label}
      </span>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          setManual(value ? value.split("-").reverse().join("/") : "");
          setError("");
        }}
      >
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
          <div className="date-manual">
            <label htmlFor={`${id}-manual`}>Hoặc nhập ngày (dd/mm/yyyy)</label>
            <div className="inline-fields">
              <Input
                id={`${id}-manual`}
                placeholder="Ví dụ: 25/12/2026"
                inputMode="numeric"
                value={manual}
                onChange={(event) => {
                  const digits = event.target.value
                    .replace(/\D/g, "")
                    .slice(0, 8);
                  setManual(
                    [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)]
                      .filter(Boolean)
                      .join("/"),
                  );
                  setError("");
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    document.getElementById(`${id}-apply`)?.click();
                  }
                }}
              />
              <Button
                id={`${id}-apply`}
                onClick={() => {
                  const parts = manual
                    .trim()
                    .match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
                  const date = parts
                    ? `${parts[3]}-${parts[2]}-${parts[1]}`
                    : "";
                  if (!isDate(date)) {
                    setError("Nhập ngày hợp lệ theo dd/mm/yyyy.");
                    return;
                  }
                  if (min && date < min) {
                    setError(
                      `Chọn ngày từ ${min.split("-").reverse().join("/")}.`,
                    );
                    return;
                  }
                  onChange(date);
                  setOpen(false);
                }}
              >
                Chọn
              </Button>
            </div>
            {error && (
              <p id={`${id}-error`} className="field-error" role="alert">
                {error}
              </p>
            )}
          </div>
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
