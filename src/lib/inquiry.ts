import { z } from 'astro/zod';

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please tell us your name.'),
  email: z.string().trim().pipe(z.email('Please enter a valid email address.')),
  phone: z
    .string()
    .trim()
    .refine((v) => v === '' || /^\+?[\d\s()-]{7,20}$/.test(v), 'Please enter a valid phone number.'),
  practice: z.string(),
  message: z.string().trim().min(20, 'Please add a little more detail (at least 20 characters).'),
  website: z.string().max(0), // honeypot: people never see it, so it must stay empty
});

export type InquiryField = keyof z.infer<typeof inquirySchema>;
