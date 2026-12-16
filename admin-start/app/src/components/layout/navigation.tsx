import { IconGauge, IconPackage, IconSettings } from "@tabler/icons-react";
export const navigation = [
  { label: "Tổng quan", href: "/", icon: IconGauge },
  {
    label: "Sản phẩm",
    icon: IconPackage,
    children: [{ label: "Tất cả sản phẩm", href: "/products" }],
  },
  { label: "Giao diện", href: "/preferences", icon: IconSettings },
];
