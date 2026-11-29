import { z } from "zod";
import type { ValidationMessages } from "@/lib/i18n/dictionary";

/**
 * اعتبارسنجی فرم Wizard در سمت کلاینت انجام می‌شود. پیام‌ها از دیکشنری زبان فعال
 * گرفته می‌شوند تا خطاها هم‌زمان با تغییر زبان ترجمه شوند.
 */
export function createRequestWizardSchema(messages: ValidationMessages) {
  return z
    .object({
      complexId: z.string().min(1, messages.complexRequired),
      panelId: z.string(),
      unknownPanel: z.boolean(),
      issueTypes: z.array(z.string()),
      description: z.string().max(1000, messages.descriptionMax),
    })
    .superRefine((data, context) => {
      if (!data.unknownPanel && data.panelId.length === 0) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["panelId"],
          message: messages.panelRequired,
        });
      }

      if (data.issueTypes.length === 0 && data.description.trim().length < 10) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["description"],
          message: messages.issueRequired,
        });
      }
    });
}

export type RequestWizardValues = z.infer<ReturnType<typeof createRequestWizardSchema>>;

export const defaultRequestValues: RequestWizardValues = {
  complexId: "",
  panelId: "",
  unknownPanel: false,
  issueTypes: [],
  description: "",
};
