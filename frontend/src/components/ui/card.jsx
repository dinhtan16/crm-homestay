import { cn } from "../../lib/utils";
export function Card({ className, ...props }) {
  return (
    <section data-slot="card" className={cn("ui-card", className)} {...props} />
  );
}
export function CardHeader({ className, ...props }) {
  return (
    <div
      data-slot="card-header"
      className={cn("ui-card-header", className)}
      {...props}
    />
  );
}
export function CardContent({ className, ...props }) {
  return (
    <div
      data-slot="card-content"
      className={cn("ui-card-content", className)}
      {...props}
    />
  );
}
export function Badge({ className, ...props }) {
  return (
    <span data-slot="badge" className={cn("ui-badge", className)} {...props} />
  );
}
