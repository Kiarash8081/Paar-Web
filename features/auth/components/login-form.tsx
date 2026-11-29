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
import { createLoginSchema, type LoginValues } from "@/features/auth/schemas";
import { useLocale } from "@/lib/i18n/provider";

export function LoginForm() {
  const { t, dictionary } = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const schema = useMemo(() => createLoginSchema(dictionary.validation), [dictionary]);

  const form = useForm<LoginValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  useEffect(() => {
    if (Object.keys(form.formState.errors).length > 0) void form.trigger();
  }, [schema, form]);

  const onSubmit = form.handleSubmit(async () => {
    setShowSuccess(false);
    setIsSubmitting(true);
    // شبیه‌سازی درخواست ورود؛ احراز هویت واقعی در این نسخه وجود ندارد و اطلاعاتی ذخیره نمی‌شود.
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setShowSuccess(true);
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight">{t("auth.login.title")}</h1>
        <p className="text-sm leading-7 text-muted-foreground">{t("auth.login.description")}</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="login-email">{t("auth.login.emailLabel")}</Label>
          <Input
            id="login-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t("auth.login.emailPlaceholder")}
            dir="ltr"
            className="text-start"
            aria-invalid={Boolean(form.formState.errors.email)}
            aria-describedby={form.formState.errors.email ? "login-email-error" : undefined}
            {...form.register("email")}
          />
          {form.formState.errors.email ? (
            <p id="login-email-error" role="alert" className="text-xs font-medium text-destructive">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>

        <PasswordInput
          id="login-password"
          label={t("auth.login.passwordLabel")}
          autoComplete="current-password"
          placeholder={t("auth.login.passwordPlaceholder")}
          error={form.formState.errors.password?.message}
          {...form.register("password")}
        />

        <Button type="submit" variant="brand" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t("auth.login.submitting")}
            </>
          ) : (
            t("auth.login.submit")
          )}
        </Button>
      </form>

      {showSuccess ? (
        <Alert variant="success">
          <CheckCircle2 aria-hidden="true" />
          <AlertTitle>{t("auth.login.successTitle")}</AlertTitle>
          <AlertDescription>{t("auth.login.successDescription")}</AlertDescription>
        </Alert>
      ) : null}

      <p className="text-center text-sm text-muted-foreground">
        {t("auth.login.noAccount")}{" "}
        <Link
          href="/register"
          className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t("auth.login.registerLink")}
        </Link>
      </p>

      <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        {t("auth.login.securityNote")}
      </p>
    </div>
  );
}
