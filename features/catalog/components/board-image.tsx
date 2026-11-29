import Image from "next/image";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

interface BoardImageProps {
  alt: string;
  priority?: boolean;
  className?: string;
}

export function BoardImage({ alt, priority = false, className }: BoardImageProps) {
  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden bg-slate-100", className)}>
      <Image
        src={asset("/images/board-placeholder.svg")}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}
