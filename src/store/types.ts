import {
  Annotation,
  AnnotationSubmission,
  BoundingBox,
} from "@/schemas/image-analyzer";

export type AnnotationSubmissionActions = {
  setImageId: (id: number) => void;
  addAnnotation: (annotation: Annotation) => void;
  removeAnnotation: (index: number) => void;
};

export type AnnotationSliceActions = {
  addBoundingBox: (box: BoundingBox) => void;
  clearBoundingBox: () => void;
  setCategoryId: (id: string) => void;
};

export type AnnotationsSlice = AnnotationSliceActions & Annotation;
export type AnnotationSubmissionSlice = AnnotationSubmission &
  AnnotationSubmissionActions;
