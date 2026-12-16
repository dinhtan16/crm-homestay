import { cn } from "../../lib/utils";
export function Input({ className, type = "text", ...props }) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn("ui-input", className)}
      {...props}
    />
  );
}
export function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn("ui-input ui-textarea", className)}
      {...props}
    />
  );
}
