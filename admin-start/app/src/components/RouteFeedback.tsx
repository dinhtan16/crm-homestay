import { Alert, Button, Stack, Title, Text } from "@mantine/core";
import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Stack p="xl">
      <Title order={1}>Không thể tải trang</Title>
      <Alert color="red">Vui lòng kiểm tra bộ lọc hoặc kết nối dịch vụ rồi thử lại.</Alert>
      <Button
        onClick={() => {
          void router.invalidate().then(reset);
        }}
      >
        Thử lại
      </Button>
      <Link to="/">Về tổng quan</Link>
    </Stack>
  );
}
export function NotFound() {
  return (
    <Stack p="xl">
      <Title order={1}>Không tìm thấy trang</Title>
      <Text>Đường dẫn này không có trong phần quản trị.</Text>
      <Link to="/">Về tổng quan</Link>
    </Stack>
  );
}
