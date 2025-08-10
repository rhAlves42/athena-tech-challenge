import { z } from "zod";

export const boundBoxSchema = z.object({
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  topLeftX: z.number(),
  topLeftY: z.number(),
});

export const annotationSchema = z.object({
  boundingBoxes: z.array(boundBoxSchema),
  categoryId: z.string().uuid(),
});

export const annotationSubmissionSchema = z.object({
  imageId: z.number().int().positive(),
  annotations: z.array(annotationSchema),
});

export type BoundingBox = z.infer<typeof boundBoxSchema>;
export type Annotation = z.infer<typeof annotationSchema>;
export type AnnotationSubmission = z.infer<typeof annotationSubmissionSchema>;
