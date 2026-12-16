import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Link } from "@tanstack/react-router";

export const CrmLink = forwardRef<
  HTMLAnchorElement,
  ComponentPropsWithoutRef<"a"> & { href: string }
>(function CrmLink({ href, ...props }, ref) {
  return <Link {...props} ref={ref} to={href} />;
});
