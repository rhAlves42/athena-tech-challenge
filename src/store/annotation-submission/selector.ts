import { useBoundStore } from "../store";

export const useAnnotatioSubmissionSelector = () => {
  const {
    annotations,

    imageId,
  } = useBoundStore();

  return {
    imageId,
    annotations,
  };
};
