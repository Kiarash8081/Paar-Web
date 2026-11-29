import Image from "next/image";
import { artForCategory } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface ProductArtProps {
  category?: string | null;
  className?: string;
  priority?: boolean;
}

export function ProductArt({ category, className, priority }: ProductArtProps) {
  return (
    <Image
      src={artForCategory(category)}
      alt=""
      width={96}
      height={96}
      priority={priority}
      aria-hidden="true"
      className={cn("object-contain", className)}
    />
  );
}