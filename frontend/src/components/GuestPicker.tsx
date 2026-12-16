"use client";
import { useId, useState } from "react";
import { Minus, Plus, Users, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Popover, PopoverTrigger, PopoverContent } from "./ui/popover";
export default function GuestPicker({
  value,
  onChange,
  max = 20,
  label = "Đi cùng ai?",
}: {
  value: string;
  onChange: (value: string) => void;
  max?: number;
  label?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(String(value));
  const [error, setError] = useState("");
  const choose = (n: number) => {
    onChange(String(n));
    setDraft(String(n));
    setError("");
  };
  const apply = () => {
    const n = Number(draft);
    if (!Number.isInteger(n) || n < 1 || n > max) {
      setError(`Nhập số nguyên từ 1 đến ${max}.`);
      return;
    }
    choose(n);
    setOpen(false);
  };
  return (
    <div className="field-stack guest-field">
      <span id={`${id}-label`} className="date-label">
        {label}
      </span>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          setDraft(String(value));
          setError("");
        }}
      >
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            className="guest-trigger"
            aria-labelledby={`${id}-label ${id}-value`}
          >
            <span id={`${id}-value`}>{value} người</span>
            <ChevronDown size={19} />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="guest-popover">
          <p className="calendar-heading">
            <Users size={18} /> Số khách lưu trú
          </p>
          <p className="muted">Chọn nhanh hoặc tự nhập số người đi cùng.</p>
          <div className="guest-presets">
            {[1, 2, 4, 6, 8]
              .filter((n) => n <= max)
              .map((n) => (
                <Button
                  key={n}
                  variant={Number(value) === n ? "default" : "outline"}
                  aria-pressed={Number(value) === n}
                  onClick={() => choose(n)}
                >
                  {n}
                </Button>
              ))}
          </div>
          <div className="guest-stepper">
            <Button
              variant="outline"
              size="icon"
              aria-label="Giảm một khách"
              disabled={Number(value) <= 1}
              onClick={() => choose(Number(value) - 1)}
            >
              <Minus size={17} />
            </Button>
            <strong aria-live="polite">{value} người</strong>
            <Button
              variant="outline"
              size="icon"
              aria-label="Thêm một khách"
              disabled={Number(value) >= max}
              onClick={() => choose(Number(value) + 1)}
            >
              <Plus size={17} />
            </Button>
          </div>
          <label className="manual-label" htmlFor={`${id}-custom`}>
            Tự nhập số khách (1–{max})
          </label>
          <div className="inline-fields">
            <Input
              id={`${id}-custom`}
              type="number"
              min="1"
              max={max}
              step="1"
              inputMode="numeric"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  apply();
                }
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-error` : undefined}
            />
            <Button onClick={apply}>Áp dụng</Button>
          </div>
          {error && (
            <p id={`${id}-error`} role="alert" className="field-error">
              {error}
            </p>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}
