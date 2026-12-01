import z from 'zod';

export const documentSchema = z.object({
  passport: z
    .object({
      series: z
        .string()
        .trim()
        .regex(/^(?:\d{2} ?\d{2})?$/, { error: 'Введите 4 цифры' })
        .optional(),

      number: z
        .string()
        .trim()
        .regex(/^(?:\d{6})?$/, { error: 'Введите 6 цифр' })
        .optional(),

      issuedBy: z.string().trim().optional(),

      issueDate: z
        .union([
          z.literal(''),
          z.iso.date({ error: 'Укажите корректную дату выдачи' }),
        ])
        .optional(),

      departmentCode: z
        .string()
        .trim()
        .regex(/^(?:\d{3}-\d{3})?$/, {
          error: 'Введите код в формате 000-000',
        })
        .optional(),
    })
    .optional(),
  snils: z
    .string()
    .trim()
    .regex(/^(?:\d{11}|\d{3}-\d{3}-\d{3}[ -]\d{2})?$/, {
      error:
        'Введите номер из 11 цифр или номер в формате 000-000-000 00',
    })
    .optional(),
  inn: z
    .string()
    .trim()
    .regex(/^(?:\d{12})?$/, {
      error: 'Введите номер из 12 цифр',
    })
    .optional(),
});

export type DocumentsFormValues = z.infer<typeof documentSchema>;
