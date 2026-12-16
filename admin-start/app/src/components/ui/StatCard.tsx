import { Group, Text, ThemeIcon } from "@mantine/core";
import { IconArrowDownRight, IconArrowUpRight, type Icon } from "@tabler/icons-react";

export function StatCard({
  label,
  value,
  icon: Icon,
  diff,
  hint,
  color = "custom",
}: {
  label: string;
  value: string;
  icon: Icon;
  diff?: number;
  hint?: string;
  color?: StatColor;
}) {
  const up = (diff ?? 0) >= 0;
  return (
    <section className={`ui-stat-card ui-tone-${color}`}>
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
          {label}
        </Text>
        <ThemeIcon color={color} variant="light" radius="md" size="lg">
          <Icon size={20} />
        </ThemeIcon>
      </Group>
      <Text fz={26} fw={700} mt={4} lh={1.2}>
        {value}
      </Text>
      {(diff !== undefined || hint) && (
        <Group gap={4} mt={6}>
          {diff !== undefined && (
            <Text
              c={up ? "teal" : "red"}
              size="sm"
              fw={600}
              style={{ display: "inline-flex", alignItems: "center" }}
            >
              {up ? <IconArrowUpRight size={16} /> : <IconArrowDownRight size={16} />}
              {Math.abs(diff)}%
            </Text>
          )}
          {hint && (
            <Text size="xs" c="dimmed">
              {hint}
            </Text>
          )}
        </Group>
      )}
    </section>
  );
}

export type StatColor = "custom" | "blue" | "teal" | "green" | "orange" | "red" | "gray";
