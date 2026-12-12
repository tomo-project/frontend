import z from 'zod';

export const DISTRACTIONS = [
  '스마트폰·SNS',
  '주변 소음',
  '피로·졸림',
  '다른 생각·걱정',
  '사람의 방해',
  '기타',
] as const;

export const reflectionFormSchema = z
  .object({
    focusScore: z.string().min(1, '집중도를 골라 주세요.'),
    distractions: z.array(z.enum(DISTRACTIONS)),
    otherDistraction: z.string(),
    comment: z.string(),
  })
  // 기타를 껐다 켜도 입력은 남기고, 제출할 때만 비운다.
  .transform((values) =>
    values.distractions.includes('기타') ? values : { ...values, otherDistraction: '' },
  );

export type ReflectionFormValues = z.infer<typeof reflectionFormSchema>;

export const EMPTY_REFLECTION_FORM: ReflectionFormValues = {
  focusScore: '',
  distractions: [],
  otherDistraction: '',
  comment: '',
};
