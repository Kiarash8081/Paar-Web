"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PasswordInput } from "@/features/auth/components/password-input";
import { createRegisterSchema, type RegisterValues } from "@/features/auth/schemas";
import { useLocale } from "@/lib/i18n/provider";

export function RegisterForm() {
  const { t, dictionary } = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const schema = useMemo(() => createRegisterSchema(dictionary.validation), [dictionary]);

  const form = useForm<RegisterValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  useEffect(() => {
    if (Object.keys(form.formState.errors).length > 0) void form.trigger();
  }, [schema, form]);

  const onSubmit = form.handleSubmit(async () => {
    setShowSuccess(false);
    setIsSubmitting(true);
    // ثبت‌نام نمایشی؛ هیچ حساب یا رمز عبوری در این نسخه ایجاد یا ذخیره نمی‌شود.
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setShowSuccess(true);
  });

  const errors = form.formState.errors;

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight">{t("auth.register.title")}</h1>
        <p className="text-sm leading-7 text-muted-foreground">{t("auth.register.description")}</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="register-name">{t("auth.register.nameLabel")}</Label>
          <Input
            id="register-name"
            autoComplete="name"
            placeholder={t("auth.register.namePlaceholder")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
            {...form.register("name")}
          />
          {errors.name ? (
            <p id="register-name-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="register-email">{t("auth.register.emailLabel")}</Label>
          <Input
            id="register-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t("auth.register.emailPlaceholder")}
            dir="ltr"
            className="text-start"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "register-email-error" : undefined}
            {...form.register("email")}
          />
          {errors.email ? (
            <p id="register-email-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <PasswordInput
          id="register-password"
          label={t("auth.register.passwordLabel")}
          autoComplete="new-password"
          placeholder={t("auth.register.passwordPlaceholder")}
          error={errors.password?.message}
          {...form.register("password")}
        />

        <PasswordInput
          id="register-confirm-password"
          label={t("auth.register.confirmLabel")}
          autoComplete="new-password"
          placeholder={t("auth.register.confirmPlaceholder")}
          error={errors.confirmPassword?.message}
          {...form.register("confirmPassword")}
        />

        <Button type="submit" variant="brand" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t("auth.register.submitting")}
            </>
          ) : (
            t("auth.register.submit")
          )}
        </Button>
      </form>

      {showSuccess ? (
        <Alert variant="success">
          <CheckCircle2 aria-hidden="true" />
          <AlertTitle>{t("auth.register.successTitle")}</AlertTitle>
          <AlertDescription>{t("auth.register.successDescription")}</AlertDescription>
        </Alert>
      ) : null}

      <p className="text-center text-sm text-muted-foreground">
        {t("auth.register.haveAccount")}{" "}
        <Link
          href="/login"
          className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t("auth.register.loginLink")}
        </Link>
      </p>

      <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        {t("auth.register.securityNote")}
      </p>
    </div>
  );
}
