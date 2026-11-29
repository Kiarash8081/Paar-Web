"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactValues } from "@/features/contact/schemas";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (values: ContactValues) => {
    // نسخه نمایشی: پیام جایی ارسال نمی‌شود و فقط وضعیت موفق UI نشان داده می‌شود.
    await new Promise((resolve) => setTimeout(resolve, 400));
    setSent(true);
    reset();
  };

  return (
    <div className="rounded-xl border bg-card p-6 md:p-8">
      <h2 className="text-lg font-bold text-foreground">با ما در ارتباط باشید ...</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        فرم زیر نمایشی است و پیام شما ارسال نمی‌شود؛ برای ارتباط سریع از شماره‌های تماس استفاده کنید.
      </p>

      {sent ? (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-lg border border-success/30 bg-success/10 p-4 text-sm text-success"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">فرم با موفقیت پر شد</p>
            <p className="mt-1 text-xs leading-6">
              این نسخه نمایشی است و پیامی ارسال نشد. برای دریافت پاسخ با دفتر مرکزی تماس بگیرید.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-3 text-xs font-semibold text-brand underline-offset-4 hover:underline"
            >
              ارسال پیام جدید
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
          <div className="space-y-2">
            <Label htmlFor="contact-name">نام و نام خانوادگی</Label>
            <Input id="contact-name" autoComplete="name" {...register("name")} aria-invalid={Boolean(errors.name)} />
            {errors.name ? <p className="text-xs text-destructive">{errors.name.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email">ایمیل</Label>
            <Input
              id="contact-email"
              type="email"
              dir="ltr"
              autoComplete="email"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message">پیام</Label>
            <Textarea
              id="contact-message"
              rows={5}
              {...register("message")}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? <p className="text-xs text-destructive">{errors.message.message}</p> : null}
          </div>
          <Button type="submit" variant="brand" size="lg" disabled={isSubmitting} className="w-full">
            <Send aria-hidden="true" />
            {isSubmitting ? "در حال ارسال..." : "ارسال درخواست"}
          </Button>
        </form>
      )}
    </div>
  );
}