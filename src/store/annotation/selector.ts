import { useBoundStore } from "../store";

export const useCategoryIdSelector = () => useBoundStore().categoryId;
