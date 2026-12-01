import { z } from 'zod';

export const contactSchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .refine(
      (value) =>
        /^(?:\+?7|8)\d{10}$/.test(value.replace(/[\s()-]/g, '')),
      { error: 'Введите телефон в формате +79991234567' },
    ),
  email: z
    .string()
    .trim()
    .pipe(
      z.union([
        z.literal(''),
        z.email({ error: 'Введите корректный e-mail' }),
      ]),
    )
    .optional(),
  telegram: z
    .string()
    .trim()
    .regex(/^(?:@?[A-Za-z0-9_]+)?$/, {
      error: 'Введите id начиная с @',
    })
    .regex(/^(?:@?[^@]{5,32})?$/, {
      error: 'Имя должно содержать от 5 до 32',
    })
    .optional(),
  cite: z
    .string()
    .trim()
    .pipe(
      z.union([
        z.literal(''),
        z.httpUrl({ error: 'Введите адрес с http:// или https://' }),
      ]),
    )
    .optional(),
});

export type ContactsFormValues = z.infer<typeof contactSchema>;
