import { Annotation } from "@/schemas/image-analyzer";
import { StateCreator } from "zustand";
import { AnnotationSubmissionSlice } from "../types";

export const createAnnotationSubmissionSlice: StateCreator<
  AnnotationSubmissionSlice
> = (set) => ({
  imageId: 0,
  annotations: [] as Annotation[],
  setImageId: (id: number) => set({ imageId: id }),
  addAnnotation: (annotation: Annotation) =>
    set((state) => ({
      ...state,
      annotations: [...state.annotations, annotation],
    })),
  removeAnnotation: (index: number) =>
    set((state) => ({
      annotations: state.annotations.filter((_, i) => i !== index),
    })),
});
