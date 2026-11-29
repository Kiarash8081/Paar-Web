import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(3, "نام و نام خانوادگی را کامل وارد کنید."),
  email: z.string().min(1, "ایمیل الزامی است.").email("ایمیل معتبر وارد کنید."),
  message: z.string().min(10, "پیام باید حداقل ۱۰ کاراکتر باشد."),
});

export type ContactValues = z.infer<typeof contactSchema>;