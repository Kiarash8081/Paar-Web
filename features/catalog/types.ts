export type BoardType = "control" | "drive" | "communication" | "display";

export const boardTypes: BoardType[] = ["control", "drive", "communication", "display"];

export type Compatibility = "passenger" | "freight" | "universal";

export type StockStatus = "available" | "limited" | "unknown";

export interface BoardSpec {
  label: string;
  value: string;
}

export interface Board {
  id: string;
  name: string;
  brand: string;
  partNumber: string;
  type: BoardType;
  compatibility: Compatibility[];
  stock: StockStatus;
  description: string;
  specs: BoardSpec[];
  features: string[];
}

/**
 * این نوع قرارداد موقت لایه UI است. در مرحله اتصال به Backend، همین شکل داده
 * از API/Server Action دریافت می‌شود و کامپوننت‌ها تغییری نیاز ندارند.
 */
