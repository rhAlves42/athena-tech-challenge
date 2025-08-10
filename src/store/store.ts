import { create } from "zustand";

import { devtools } from "zustand/middleware";
import { createAnnotationSubmissionSlice } from "./annotation-submission/slice";
import { AnnotationsSlice, AnnotationSubmissionSlice } from "./types";
import { createAnnotationSlice } from "./annotation/slice";

type CombinedState = AnnotationSubmissionSlice & AnnotationsSlice & {};

export const useBoundStore = create<CombinedState>()(
  devtools((...a) => ({
    ...createAnnotationSlice(...a),
    ...createAnnotationSubmissionSlice(...a),
  }))
);
