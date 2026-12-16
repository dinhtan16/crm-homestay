import { Button, Group, Paper, Stack, Text, Title } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { useTemplatePreferences } from "./layout/template/TemplatePreferencesProvider";
import { TemplateCustomizer } from "./layout/template/TemplateCustomizer";
import { PageHeading } from "./PageHeading";
export function Preferences() {
  const { appearance: colorScheme, update } = useTemplatePreferences();
  const setColorScheme = (appearance: "light" | "dark") => update({ appearance });
  return (
    <>
      <PageHeading
        title="Giao diện"
        description="Chọn giao diện phù hợp với không gian làm việc của bạn."
      />
      <Paper p="xl" withBorder radius="md">
        <Stack gap="md">
          <Title order={2} size="h4">
            Chế độ hiển thị
          </Title>
          <Text size="sm" c="dimmed">
            Lựa chọn được lưu trên trình duyệt này.
          </Text>
          <TemplateCustomizer />
          <Group>
            <Button
              leftSection={<IconSun size={18} />}
              variant={colorScheme === "light" ? "filled" : "default"}
              onClick={() => setColorScheme("light")}
            >
              Sáng
            </Button>
            <Button
              leftSection={<IconMoon size={18} />}
              variant={colorScheme === "dark" ? "filled" : "default"}
              onClick={() => setColorScheme("dark")}
            >
              Tối
            </Button>
          </Group>
        </Stack>
      </Paper>
    </>
  );
}
