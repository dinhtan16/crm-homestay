"use client";
import { SimpleGrid, type SimpleGridProps } from "@mantine/core";
import type { Icon } from "@tabler/icons-react";
import { StatCard, type StatColor } from "./StatCard";
import styles from "./StatRow.module.css";

export type StatItem = {
  label: string;
  value: string;
  icon: Icon;
  diff?: number;
  hint?: string;
  color?: StatColor;
};

/** Row of StatCards; one column per item from xs up unless `cols` is given. */
export function StatRow({
  items,
  cols,
  compact = false,
}: {
  items: StatItem[];
  cols?: SimpleGridProps["cols"];
  compact?: boolean;
}) {
  if (compact) {
    return (
      <SimpleGrid cols={cols ?? { base: 1, xs: items.length }} spacing={0} className={styles.strip}>
        {items.map((item) => (
          <dl key={item.label} className={`${styles.metric} ui-tone-${item.color ?? "custom"}`}>
            <dt title={item.hint}>{item.label}</dt>
            <dd>{item.value}</dd>
          </dl>
        ))}
      </SimpleGrid>
    );
  }
  return (
    <SimpleGrid cols={cols ?? { base: 1, xs: items.length }} spacing="md">
      {items.map((s) => (
        <StatCard
          key={s.label}
          label={s.label}
          value={s.value}
          icon={s.icon}
          diff={s.diff}
          hint={s.hint}
          color={s.color}
        />
      ))}
    </SimpleGrid>
  );
}

/** One stat per status of a status map, counting the rows in that status. */
export function statusStats<K extends string>(
  map: Record<K, { label: string; color?: string }>,
  rows: { status: K }[],
  icons: Record<K, Icon>,
  hint?: string,
): StatItem[] {
  return (Object.keys(map) as K[]).map((k) => ({
    label: map[k].label,
    color: (["custom", "blue", "green", "teal", "orange", "red", "gray"].includes(
      map[k].color?.split(".")[0] ?? "",
    )
      ? map[k].color?.split(".")[0]
      : "custom") as StatColor,
    value: String(rows.filter((r) => r.status === k).length),
    icon: icons[k],
    hint,
  }));
}
