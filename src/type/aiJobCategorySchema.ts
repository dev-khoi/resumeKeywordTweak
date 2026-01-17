import { z } from "zod";
const aiJobCategorySchema = z.object({
  company: z.string().nullable(),
  positionTitle: z.string(),
  location: z.string().nullable(),
  minSalary: z.number().nullable(),
  maxSalary: z.number().nullable(),
  currencyType: z.string().nullable(),
  payPeriod: z.string().nullable(),
  jobType: z.string().nullable(),
  jobDescription: z.string().nullable(),
  notes: z.string().nullable(),
});

type aiJobCategory = z.infer<typeof aiJobCategorySchema>;

export { aiJobCategorySchema, type aiJobCategory };
