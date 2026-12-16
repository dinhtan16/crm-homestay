import { createFileRoute } from "@tanstack/react-router";
import { Preferences } from "../components/Preferences";
export const Route = createFileRoute("/preferences")({
  ssr: false,
  head: () => ({ meta: [{ title: "Giao diện | Cộng Đồng Shop" }] }),
  component: Preferences,
});
