import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }).min(2, 'Name must be at least 2 characters long'),
    email: z.string({
      required_error: 'Email is required',
    }).email('Not a valid email address'),
    password: z.string({
      required_error: 'Password is required',
    }).min(6, 'Password must be at least 6 characters long'),
    role: z.enum(['Admin', 'Sales User']).optional(),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string({
      required_error: 'Email is required',
    }).email('Not a valid email address'),
    password: z.string({
      required_error: 'Password is required',
    }),
  }),
});
