import { z } from 'zod';

export const generalInfoSchema = z.object({
  firstName: z.string().trim().min(1, { error: 'Миниму 1 буква' }),
  lastName: z.string().trim().min(2, { error: 'Минмум 2 буквы' }),
  middleName: z.string().optional(),
  sex: z.enum(['men', 'women']),
  city: z.string().trim().min(1, { error: 'Введите город' }),
  dateBirtday: z.iso
    .date({ error: 'Укажите корректную дату рождения' })
    .pipe(
      z
        .string()
        .refine(
          (value) =>
            new Date(`${value}T00:00:00`).getTime() <= Date.now(),
          { error: 'Дата рождения не может быть в будущем' },
        ),
    ),
});

export type GeneralInfoFormValues = z.infer<typeof generalInfoSchema>;
