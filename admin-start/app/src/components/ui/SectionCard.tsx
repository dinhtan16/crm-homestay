import { Box, Card, Group, Paper, Text, Title } from "@mantine/core";

export function SectionCard({
  title,
  description,
  actions,
  children,
  radius = "lg",
  p = "lg",
  banded = false,
  id,
}: {
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  radius?: string | number;
  p?: string | number;
  /**
   * Title in a tinted band (primary light) above a white body: tells blocks apart on long forms
   * while every block keeps the same colour.
   */
  banded?: boolean;
  id?: string;
}) {
  const heading = (title || actions) && (
    <Group justify="space-between" align="center" p={banded ? undefined : 16}>
      <div>
        {title && (
          <Title order={2} size="h5" c={banded ? "var(--ui-primary-color-light-color)" : undefined}>
            {title}
          </Title>
        )}
        {description && (
          <Text size="sm" c="dimmed" mt={2}>
            {description}
          </Text>
        )}
      </div>
      {actions}
    </Group>
  );

  if (banded)
    return (
      <Card withBorder radius={radius} padding={p} id={id}>
        {heading && (
          <Card.Section
            withBorder
            inheritPadding
            py="sm"
            mb="md"
            bg="var(--ui-primary-color-light)"
          >
            {heading}
          </Card.Section>
        )}
        {children}
      </Card>
    );

  return (
    <Paper withBorder radius={radius} p={0} id={id}>
      {heading}
      <Box p={p} pt={heading ? 0 : undefined}>
        {children}
      </Box>
    </Paper>
  );
}
