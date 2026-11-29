"use client";

import { useRef, useState } from "react";
import { ImageUp, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LocalAttachment } from "@/features/request/types";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

interface ImageUploadProps {
  attachment: LocalAttachment | null;
  onChange: (attachment: LocalAttachment | null) => void;
}

/**
 * آپلود نمایشی: فایل فقط در حافظه مرورگر preview می‌شود و هیچ درخواستی به
 * سرور ارسال نمی‌گردد. در نسخه نهایی آپلود واقعی با اعتبارسنجی سمت سرور انجام می‌شود.
 */
export function ImageUpload({ attachment, onChange }: ImageUploadProps) {
  const { t } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // ورودی پاک می‌شود تا انتخاب دوباره همان فایل هم رویداد را فعال کند.
    event.target.value = "";
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError(t("wizard.upload.errorType"));
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError(t("wizard.upload.errorSize"));
      return;
    }

    setError(null);
    onChange({ file, previewUrl: URL.createObjectURL(file) });
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{t("wizard.upload.title")}</p>

      {attachment ? (
        <div className="overflow-hidden rounded-lg border bg-slate-50">
          {/* تصویر از Blob محلی خوانده می‌شود؛ به همین دلیل از Image بهینه‌ساز Next استفاده نمی‌کنیم. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={attachment.previewUrl}
            alt={t("wizard.upload.previewAlt")}
            className="max-h-56 w-full object-contain"
          />
          <div className="flex items-center justify-between gap-3 border-t bg-background px-4 py-2.5">
            <span className="truncate text-xs text-muted-foreground">{attachment.file.name}</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                onChange(null);
                setError(null);
              }}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t("wizard.upload.delete")}
            </Button>
          </div>
        </div>
      ) : (
        <div
          className={cn(
            "flex flex-col items-center justify-center rounded-lg border border-dashed bg-slate-50 px-6 py-10 text-center",
          )}
        >
          <ImageUp className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium">{t("wizard.upload.emptyTitle")}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{t("wizard.upload.formats")}</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => inputRef.current?.click()}
          >
            {t("wizard.upload.select")}
          </Button>
          <input
            ref={inputRef}
            id="board-image"
            type="file"
            accept={ACCEPTED_TYPES.join(",")}
            className="sr-only"
            onChange={handleFile}
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
      )}

      {error ? (
        <p role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}

      <p className="text-xs leading-5 text-muted-foreground">{t("wizard.upload.note")}</p>
    </div>
  );
}
