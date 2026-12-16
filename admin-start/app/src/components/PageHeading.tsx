import type { ReactNode } from "react";
import { PageHeader } from "./ui/PageHeader";
export function PageHeading({
  title,
  source,
  action,
}: {
  title: string;
  description: string;
  source?: string;
  action?: ReactNode;
}) {
  return <PageHeader title={title} demo={source === "demo"} actions={action} />;
}
