import { StateCreator } from "zustand";
import { AnnotationsSlice } from "../types";
import { BoundingBox } from "@/schemas/image-analyzer";

export const createAnnotationSlice: StateCreator<AnnotationsSlice> = (set) => ({
  boundingBoxes: [],
  categoryId: "",
  addBoundingBox: (box: BoundingBox) =>
    set(() => ({
      boundingBoxes: [box],
    })),
  clearBoundingBox: () =>
    set(() => ({
      boundingBoxes: [],
    })),
  setCategoryId: (id: string) => set({ categoryId: id }),
});
