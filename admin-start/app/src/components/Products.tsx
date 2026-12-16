import {
  Badge,
  Button,
  Group,
  Paper,
  Stack,
  Table,
  Tabs,
  Text,
  TextInput,
  ThemeIcon,
} from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { IconPackage, IconSearch } from "@tabler/icons-react";
import type { ProductList, ProductSearch } from "@admin-start/contracts";
import { PageHeading } from "./PageHeading";
import { money } from "./format";

export function Products({ data, search }: { data: ProductList; search: ProductSearch }) {
  return (
    <Stack gap="sm">
      <PageHeading
        title="Sản phẩm"
        description="Theo dõi danh mục, giá bán và số lượng tồn kho."
        source={data.source}
      />
      <Tabs value={search.status}>
        <Tabs.List aria-label="Trạng thái sản phẩm">
          {(
            [
              { value: "all", label: "Tất cả" },
              { value: "active", label: "Đang bán" },
              { value: "draft", label: "Bản nháp" },
            ] as const
          ).map((tab) => (
            <Tabs.Tab
              key={tab.value}
              value={tab.value}
              renderRoot={(props) => (
                <Link
                  {...props}
                  to="/products"
                  search={{ ...search, status: tab.value, page: 1 }}
                />
              )}
            >
              {tab.label}
              {search.status === tab.value ? ` (${data.total})` : ""}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs>
      <Paper withBorder radius="md">
        <form
          method="get"
          action="/products"
          className="filters"
          key={`${search.q}:${search.status}:${search.pageSize}`}
        >
          <TextInput
            name="q"
            aria-label="Tìm kiếm sản phẩm"
            placeholder="Tìm kiếm sản phẩm hoặc mã SKU…"
            defaultValue={search.q}
            maxLength={120}
            leftSection={<IconSearch size={17} />}
          />
          <input type="hidden" name="status" value={search.status} />
          <input type="hidden" name="pageSize" value={search.pageSize} />
          <Button type="submit">Áp dụng</Button>
          <Button
            renderRoot={(props) => (
              <Link
                {...props}
                to="/products"
                search={{ q: "", status: "all", page: 1, pageSize: 8 }}
              />
            )}
            variant="default"
          >
            Đặt lại
          </Button>
        </form>
        {data.items.length > 0 ? (
          <Table.ScrollContainer minWidth={780}>
            <Table verticalSpacing="sm" horizontalSpacing="lg" highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Sản phẩm</Table.Th>
                  <Table.Th>Danh mục</Table.Th>
                  <Table.Th>Giá bán</Table.Th>
                  <Table.Th>Tồn kho</Table.Th>
                  <Table.Th>Trạng thái</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {data.items.map((p) => (
                  <Table.Tr key={p.id}>
                    <Table.Td>
                      <Group wrap="nowrap" gap="sm">
                        <ThemeIcon variant="light" color="gray" size={40} radius="lg">
                          <IconPackage size={21} />
                        </ThemeIcon>
                        <div>
                          <Text size="sm" fw={500}>
                            {p.name}
                          </Text>
                          <Text size="xs" c="dimmed" mt={3}>
                            {p.sku}
                          </Text>
                        </div>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed">
                        {p.category}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" fw={500}>
                        {money(p.price)}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c={p.stock < 5 ? "orange" : undefined}>
                        {p.stock}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge color={p.status === "active" ? "green" : "yellow"} variant="light">
                        {p.status === "active" ? "Đang bán" : "Bản nháp"}
                      </Badge>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        ) : (
          <Stack align="center" p={48} gap="sm">
            <ThemeIcon size={48} color="gray" variant="light">
              <IconSearch size={25} />
            </ThemeIcon>
            <Text fw={600}>Không có sản phẩm phù hợp</Text>
            <Text size="sm" c="dimmed">
              Thử từ khóa khác hoặc đặt lại bộ lọc.
            </Text>
          </Stack>
        )}
        <div className="pagination">
          <Text size="sm" c="dimmed">
            {data.total} sản phẩm · Trang {data.page}/{Math.max(1, data.totalPages)}
          </Text>
          <Group gap="xs">
            {data.page > 1 && (
              <Button
                renderRoot={(props) => (
                  <Link {...props} to="/products" search={{ ...search, page: data.page - 1 }} />
                )}
                variant="default"
                size="xs"
              >
                Trang trước
              </Button>
            )}
            {data.page < data.totalPages && (
              <Button
                renderRoot={(props) => (
                  <Link {...props} to="/products" search={{ ...search, page: data.page + 1 }} />
                )}
                variant="default"
                size="xs"
              >
                Trang sau
              </Button>
            )}
          </Group>
        </div>
      </Paper>
    </Stack>
  );
}
