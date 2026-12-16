import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AdminUIProvider } from "../components/layout/AdminUIProvider";
import { AdminShell } from "../components/AdminShell";
import { RouteError, NotFound } from "../components/RouteFeedback";
import stylesheet from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Quản trị | Cộng Đồng Shop" },
      { name: "description", content: "Không gian quản trị Cộng Đồng Shop." },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "stylesheet", href: stylesheet }],
  }),
  component: Root,
  shellComponent: Document,
  errorComponent: RouteError,
  notFoundComponent: NotFound,
});
function Root() {
  return (
    <AdminUIProvider>
      <AdminShell>
        <Outlet />
      </AdminShell>
    </AdminUIProvider>
  );
}
function Document({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-template-mode="light">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
