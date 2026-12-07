import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  email: z.string().email("Invalid email address").max(255),
  company: z.string().max(255).optional(),
  projectType: z.string().min(1, "Please select a project type").max(100),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
  metadata: z.object({}).passthrough().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
