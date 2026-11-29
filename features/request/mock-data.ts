export interface MockComplex {
  id: string;
  name: string;
  code: string;
  city: string;
  units: string;
}

export interface MockPanel {
  id: string;
  name: string;
  brand: string;
  modelCode: string;
}

/**
 * داده‌های این فایل نمایشی‌اند. هیچ مجتمع، تابلو یا مشتری واقعی وجود ندارد و
 * در فاز بعدی از API دریافت می‌شود.
 */

export const mockComplexes: MockComplex[] = [
  { id: "complex-1", name: "مجتمع نمونه ۱", code: "CMP-101", city: "شهر نمونه", units: "۲۴ واحد" },
  { id: "complex-2", name: "مجتمع نمونه ۲", code: "CMP-102", city: "شهر نمونه", units: "۴۸ واحد" },
  { id: "complex-3", name: "برج نمونه آ", code: "CMP-201", city: "شهر نمونه", units: "۱۲ واحد" },
  { id: "complex-4", name: "مجتمع تجاری نمونه", code: "CMP-301", city: "شهر نمونه", units: "۳۶ واحد" },
  { id: "complex-5", name: "مجتمع مسکونی نمونه ب", code: "CMP-205", city: "شهر نمونه", units: "۱۶ واحد" },
];

export const mockPanels: MockPanel[] = [
  { id: "panel-1", name: "تابلو نمونه ۱", brand: "برند نمونه آ", modelCode: "TB-100" },
  { id: "panel-2", name: "تابلو نمونه ۲", brand: "برند نمونه ب", modelCode: "TB-200" },
  { id: "panel-3", name: "تابلو نمونه ۳", brand: "برند نمونه پ", modelCode: "TB-300" },
];

export const issueOptions = ["burned", "stuck", "control", "power", "comm", "other"] as const;

export type IssueId = (typeof issueOptions)[number];

export function getComplexById(id: string): MockComplex | undefined {
  return mockComplexes.find((complex) => complex.id === id);
}

export function getPanelById(id: string): MockPanel | undefined {
  return mockPanels.find((panel) => panel.id === id);
}
