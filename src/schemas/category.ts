import { z } from "zod";

export const categoryItemSchema = z.object({
  id: z.string(),
  name: z.string(),
});

export const categoryListSchema = z.array(categoryItemSchema);

export type CategoryItem = z.infer<typeof categoryItemSchema>;
export type CategoryList = z.infer<typeof categoryListSchema>;
