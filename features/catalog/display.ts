import { useMemo } from "react";
import type { MessageKey } from "@/lib/i18n/dictionary";
import { useLocale } from "@/lib/i18n/provider";
import { boardBrands } from "@/features/catalog/mock-data";
import type { Board, BoardType, Compatibility, StockStatus } from "@/features/catalog/types";

const typeKeys: Record<BoardType, MessageKey> = {
  control: "boards.typeNames.control",
  drive: "boards.typeNames.drive",
  communication: "boards.typeNames.communication",
  display: "boards.typeNames.display",
};

const compatibilityKeys: Record<Compatibility, MessageKey> = {
  passenger: "boards.compatibilityNames.passenger",
  freight: "boards.compatibilityNames.freight",
  universal: "boards.compatibilityNames.universal",
};

const stockKeys: Record<StockStatus, MessageKey> = {
  available: "boards.stockNames.available",
  limited: "boards.stockNames.limited",
  unknown: "boards.stockNames.unknown",
};

export function useCatalogLabels() {
  const { t, dictionary } = useLocale();

  return useMemo(
    () => ({
      typeLabel: (type: BoardType) => t(typeKeys[type]),
      compatibilityLabel: (compatibility: Compatibility) => t(compatibilityKeys[compatibility]),
      stockLabel: (stock: StockStatus) => t(stockKeys[stock]),
      brandLabel: (brand: string) => {
        const index = boardBrands.indexOf(brand);
        return dictionary.boards.sampleBrands[index] ?? brand;
      },
      boardDisplay: (board: Board) => {
        const brandIndex = boardBrands.indexOf(board.brand);
        return {
          name: t("boards.sampleName", {
            type: t(typeKeys[board.type]),
            partNumber: board.partNumber,
          }),
          brand: dictionary.boards.sampleBrands[brandIndex] ?? board.brand,
          description: dictionary.boards.sampleDescription,
          features: dictionary.boards.sampleFeatures,
          specs: dictionary.boards.sampleSpecs,
        };
      },
    }),
    [t, dictionary],
  );
}
