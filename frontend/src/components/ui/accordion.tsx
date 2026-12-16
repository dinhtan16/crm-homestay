"use client";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
export const Accordion = AccordionPrimitive.Root;
export function AccordionItem({
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item className="ui-accordion-item" {...props}>
      {children}
    </AccordionPrimitive.Item>
  );
}
export function AccordionTrigger({
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="ui-accordion-header">
      <AccordionPrimitive.Trigger className="ui-accordion-trigger" {...props}>
        {children}
        <ChevronDown size={19} />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}
export function AccordionContent({
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className="ui-accordion-content"
      data-slot="accordion-content"
      {...props}
    >
      <div>{children}</div>
    </AccordionPrimitive.Content>
  );
}
