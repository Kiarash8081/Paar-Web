import { z } from "zod";
import type { ValidationMessages } from "@/lib/i18n/dictionary";

export function createLoginSchema(messages: ValidationMessages) {
  return z.object({
    email: z.string().min(1, messages.emailRequired).email(messages.emailInvalid),
    password: z.string().min(8, messages.passwordMin),
  });
}

export type LoginValues = z.infer<ReturnType<typeof createLoginSchema>>;

export function createRegisterSchema(messages: ValidationMessages) {
  return z
    .object({
      name: z.string().min(3, messages.nameMin),
      email: z.string().min(1, messages.emailRequired).email(messages.emailInvalid),
      password: z.string().min(8, messages.passwordMin),
      confirmPassword: z.string().min(1, messages.confirmRequired),
    })
    .refine((data) => data.password === data.confirmPassword, {
      path: ["confirmPassword"],
      message: messages.passwordMismatch,
    });
}

export type RegisterValues = z.infer<ReturnType<typeof createRegisterSchema>>;
