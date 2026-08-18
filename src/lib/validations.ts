import { z } from 'zod'

export const workshopRegistrationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  organization: z.string().min(2, 'College or company name is required'),
  track: z.string().min(1, 'Please select a workshop track'),
})

export type WorkshopRegistration = z.infer<typeof workshopRegistrationSchema>

export const contactLeadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  service: z.string().min(1, 'Please select a service interest'),
  message: z.string().min(10, 'Tell us a bit more about your goals'),
})

export type ContactLead = z.infer<typeof contactLeadSchema>
