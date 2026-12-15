import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Please enter your name.").max(100),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254),

  subject: z.string().trim().min(1, "Please add a subject.").max(150),

  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(500, "Please use 500 characters or fewer."),
});

export type ContactFormData = z.infer<typeof contactSchema>;
