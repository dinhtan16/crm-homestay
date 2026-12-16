import { Suspense } from "react";
import { Await, Link } from "@tanstack/react-router";
import {
  Alert,
  Badge,
  Button,
  Grid,
  Group,
  Progress,
  Skeleton,
  Stack,
  Table,
  Text,
  ThemeIcon,
} from "@mantine/core";
import {
  IconArrowRight,
  IconBox,
  IconCircleCheck,
  IconCoins,
  IconPackage,
  IconAlertTriangle,
} from "@tabler/icons-react";
import type { Overview, ProductList } from "@admin-start/contracts";
import { PageHeading } from "./PageHeading";
import { StatRow } from "./ui/StatRow";
import { SectionCard } from "./ui/SectionCard";
import { money, number } from "./format";

export function Dashboard({
  overview,
  products,
}: {
  overview: Overview;
  products: Promise<ProductList | null>;
}) {
  return (
    <Stack gap="lg">
      <PageHeading
        title="Tổng quan"
        description="Tình hình danh mục và tồn kho cửa hàng."
        source={overview.source}
        action={
          <Button
            renderRoot={(props) => (
              <Link
                {...props}
                to="/products"
                search={{ q: "", status: "all", page: 1, pageSize: 8 }}
              />
            )}
            variant="default"
            size="xs"
            rightSection={<IconArrowRight size={14} />}
          >
            Xem sản phẩm
          </Button>
        }
      />
      <StatRow
        cols={{ base: 1, xs: 2, lg: 4 }}
        items={[
          {
            label: "Tổng sản phẩm",
            value: number(overview.products),
            hint: "Sản phẩm trong danh mục",
            icon: IconPackage,
          },
          {
            label: "Đang kinh doanh",
            value: number(overview.active),
            hint: "Sản phẩm đang hoạt động",
            icon: IconCircleCheck,
          },
          {
            label: "Sắp hết hàng",
            value: number(overview.lowStock),
            hint: "Tồn kho dưới 5 sản phẩm",
            icon: IconAlertTriangle,
          },
          {
            label: "Giá trị tồn kho",
            value: money(overview.inventoryValue),
            hint: "Tạm tính theo giá niêm yết",
            icon: IconCoins,
          },
        ]}
      />
      <Grid>
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <SectionCard title="Danh mục sản phẩm" description="Phân bổ theo nhóm sản phẩm">
            <Stack gap="lg">
              {overview.categories.length === 0 && <Text c="dimmed">Chưa có danh mục.</Text>}
              {overview.categories.map((category, index) => (
                <div key={category.name}>
                  <Group justify="space-between" mb={8}>
                    <Group gap="sm">
                      <ThemeIcon
                        color={["custom", "teal", "orange"][index % 3]}
                        variant="light"
                        size={32}
                      >
                        <IconBox size={18} />
                      </ThemeIcon>
                      <Text size="sm">{category.name}</Text>
                    </Group>
                    <Text size="sm" c="dimmed">
                      {category.count} sản phẩm
                    </Text>
                  </Group>
                  <Progress
                    value={overview.products ? (category.count / overview.products) * 100 : 0}
                    color={["custom", "teal", "orange"][index % 3]}
                    size={7}
                    aria-label={`Tỷ lệ ${category.name}`}
                  />
                </div>
              ))}
            </Stack>
          </SectionCard>
        </Grid.Col>
        <Grid.Col span={{ base: 12, lg: 4 }}>
          <SectionCard title="Việc cần làm" p="md">
            <Stack gap="sm">
              <Group justify="space-between">
                <Group gap="sm">
                  <ThemeIcon variant="light" color="orange" radius="md">
                    <IconAlertTriangle size={18} />
                  </ThemeIcon>
                  <Text size="sm">Sản phẩm sắp hết</Text>
                </Group>
                <Badge variant="light" color="orange">
                  {overview.lowStock}
                </Badge>
              </Group>
              <Group justify="space-between">
                <Group gap="sm">
                  <ThemeIcon variant="light" color="gray" radius="md">
                    <IconPackage size={18} />
                  </ThemeIcon>
                  <Text size="sm">Chưa kinh doanh</Text>
                </Group>
                <Badge variant="light" color="gray">
                  {overview.products - overview.active}
                </Badge>
              </Group>
            </Stack>
          </SectionCard>
        </Grid.Col>
      </Grid>
      <SectionCard
        title="Sản phẩm trong cửa hàng"
        description="Giá bán và tình trạng tồn kho"
        p={0}
        actions={
          <Link
            to="/products"
            search={{ q: "", status: "all", page: 1, pageSize: 8 }}
            className="text-link"
          >
            Xem tất cả
          </Link>
        }
      >
        <Suspense
          fallback={
            <Stack p="md" aria-label="Đang tải danh sách sản phẩm">
              <Skeleton h={40} />
              <Skeleton h={40} />
              <Skeleton h={40} />
            </Stack>
          }
        >
          <Await promise={products}>
            {(data) =>
              data ? (
                <Table.ScrollContainer minWidth={600}>
                  <Table verticalSpacing="sm" horizontalSpacing="lg" highlightOnHover>
                    <Table.Thead>
                      <Table.Tr>
                        <Table.Th>Sản phẩm</Table.Th>
                        <Table.Th>Giá bán</Table.Th>
                        <Table.Th>Tồn kho</Table.Th>
                        <Table.Th>Trạng thái</Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {data.items.map((p) => (
                        <Table.Tr key={p.id}>
                          <Table.Td>
                            <Text size="sm" fw={500}>
                              {p.name}
                            </Text>
                            <Text size="xs" c="dimmed">
                              {p.sku}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <strong className="ui-money">{money(p.price)}</strong>
                          </Table.Td>
                          <Table.Td>{p.stock}</Table.Td>
                          <Table.Td>
                            <Badge
                              color={p.status === "active" ? "green" : "yellow"}
                              variant="light"
                            >
                              {p.status === "active" ? "Đang bán" : "Bản nháp"}
                            </Badge>
                          </Table.Td>
                        </Table.Tr>
                      ))}
                    </Table.Tbody>
                  </Table>
                  {data.items.length === 0 && (
                    <Text p="lg" c="dimmed">
                      Chưa có sản phẩm.
                    </Text>
                  )}
                </Table.ScrollContainer>
              ) : (
                <Alert color="orange">
                  Chưa tải được sản phẩm.{" "}
                  <Link to="/products" search={{ q: "", status: "all", page: 1, pageSize: 8 }}>
                    Thử mở danh sách
                  </Link>
                </Alert>
              )
            }
          </Await>
        </Suspense>
      </SectionCard>
    </Stack>
  );
}
