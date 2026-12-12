import z from 'zod';

export const DISTRACTIONS = [
  '스마트폰·SNS',
  '주변 소음',
  '피로·졸림',
  '다른 생각·걱정',
  '사람의 방해',
  '기타',
] as const;

export const reflectionFormSchema = z.object({
  focusScore: z.string().min(1, '집중도를 골라 주세요.'),
  distractions: z.array(z.enum(DISTRACTIONS)),
  otherDistraction: z.string(),
  comment: z.string(),
});

export type ReflectionFormValues = z.infer<typeof reflectionFormSchema>;

export const EMPTY_REFLECTION_FORM: ReflectionFormValues = {
  focusScore: '',
  distractions: [],
  otherDistraction: '',
  comment: '',
};
