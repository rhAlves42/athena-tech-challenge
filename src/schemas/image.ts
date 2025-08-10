import { z } from "zod";

export const imageItemSchema = z.object({
  id: z.number().int().positive(),
  url: z.string(),
});

export const imageListSchema = z.array(imageItemSchema);

export type ImageItem = z.infer<typeof imageItemSchema>;
export type ImageList = z.infer<typeof imageListSchema>;
