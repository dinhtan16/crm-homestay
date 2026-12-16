import { cn } from "../../lib/utils";
export function Card({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section data-slot="card" className={cn("ui-card", className)} {...props} />
  );
}
export function CardHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("ui-card-header", className)}
      {...props}
    />
  );
}
export function CardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("ui-card-content", className)}
      {...props}
    />
  );
}
export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="badge" className={cn("ui-badge", className)} {...props} />
  );
}
