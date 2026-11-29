import type { Dictionary } from "@/lib/i18n/messages/fa";

type Primitive = string | number | boolean | null | undefined;

export type MessagePath<T, Prefix extends string = ""> = {
  [K in keyof T & string]: T[K] extends Primitive
    ? `${Prefix}${K}`
    : T[K] extends readonly unknown[]
      ? `${Prefix}${K}`
      : MessagePath<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type MessageKey = MessagePath<Dictionary>;

type InterpolationValues = Record<string, string | number>;

export function interpolate(template: string, values?: InterpolationValues): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

function resolvePath(dictionary: Dictionary, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (value, part) =>
        value && typeof value === "object" ? (value as Record<string, unknown>)[part] : undefined,
      dictionary,
    );
}

export type Translate = (path: MessageKey, values?: InterpolationValues) => string;

export function createTranslator(dictionary: Dictionary): Translate {
  return (path, values) => {
    const value = resolvePath(dictionary, path);
    if (typeof value !== "string") return path;
    return interpolate(value, values);
  };
}

/** تابع پیام‌ها برای اسکیماهای Zod: کلید پیام‌ها هنگام ساخت اسکیما به متن ترجمه تبدیل می‌شود. */
export type ValidationMessages = {
  emailRequired: string;
  emailInvalid: string;
  passwordMin: string;
  nameMin: string;
  confirmRequired: string;
  passwordMismatch: string;
  complexRequired: string;
  panelRequired: string;
  descriptionMax: string;
  issueRequired: string;
};

export function toValidationMessages(dictionary: Dictionary): ValidationMessages {
  return dictionary.validation;
}
