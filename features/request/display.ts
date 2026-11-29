import { useMemo } from "react";
import { mockComplexes, mockPanels, type MockComplex, type MockPanel } from "@/features/request/mock-data";
import { useLocale } from "@/lib/i18n/provider";

export function useRequestLabels() {
  const { dictionary } = useLocale();

  return useMemo(
    () => ({
      complexDisplay: (complex: MockComplex) => {
        const index = mockComplexes.indexOf(complex);
        return {
          name: dictionary.wizard.complex.sampleNames[index] ?? complex.name,
          city: dictionary.wizard.complex.sampleCity,
          units: dictionary.wizard.complex.sampleUnits[index] ?? complex.units,
        };
      },
      panelDisplay: (panel: MockPanel) => {
        const index = mockPanels.indexOf(panel);
        return {
          name: dictionary.wizard.panel.sampleNames[index] ?? panel.name,
          brand: dictionary.boards.sampleBrands[index] ?? panel.brand,
        };
      },
    }),
    [dictionary],
  );
}
