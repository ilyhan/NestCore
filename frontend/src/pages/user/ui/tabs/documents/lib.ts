import z from 'zod';

export const documentSchema = z.object({
  passport: z.object({
    series: z
      .string()
      .trim()
      .regex(/^\d{2} ?\d{2}$/, {
        error: 'Введите 4 цифры',
      }),
    number: z
      .string()
      .trim()
      .regex(/^\d{6}$/, {
        error: 'Введите 6 цифр',
      }),
    issuedBy: z.string().trim().min(1, {
      error: 'Минимум 1 символов',
    }),
    issueDate: z.iso.date({
      error: 'Укажите корректную дату выдачи',
    }),
    departmentCode: z
      .string()
      .trim()
      .regex(/^\d{3}-\d{3}$/, {
        error: 'Введите код в формате 000000',
      }),
  }),
  snils: z
    .string()
    .trim()
    .regex(/^(?:\d{11}|\d{3}-\d{3}-\d{3}[ -]\d{2})?$/, {
      error:
        'Введите номер из 11 цифр или номер в формате 000-000-000 00',
    }),
  inn: z
    .string()
    .trim()
    .regex(/^(?:\d{12})?$/, {
      error: 'Введите номер из 12 цифр',
    }),
});

export type DocumentsFormValues = z.infer<typeof documentSchema>;
