export type DashboardStatId = "total" | "inReview" | "offers" | "orders";

export interface DashboardStat {
  id: DashboardStatId;
  value: number;
}

/**
 * آمار داشبورد فقط برای طراحی UI است. هیچ محاسبه واقعی یا داده‌ای پشت این
 * اعداد وجود ندارد و در فاز بعدی از API خوانده می‌شود.
 */
export const dashboardStats: DashboardStat[] = [
  { id: "total", value: 12 },
  { id: "inReview", value: 4 },
  { id: "offers", value: 3 },
  { id: "orders", value: 1 },
];
