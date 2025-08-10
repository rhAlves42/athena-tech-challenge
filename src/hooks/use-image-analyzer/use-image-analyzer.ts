import { useCallback, useEffect, useState } from "react";
import useBoxDrawer from "@/hooks/use-box-drawer/use-box-drawer";
import { ImageItem } from "@/schemas/image";
import { ChangeUnderAnalysisImage } from "./types";
import { useBoundStore } from "@/store/store";
import { useImages } from "../use-image/use-image";
import { useAnnotations } from "../use-annotations/use-annotations";

export const useImageAnalyzer = () => {
  const {
    queryCient: { data: images, isLoading: fetchingImages },
    handleSelectImage,
  } = useImages({
    limit: 10,
  });

  const { submitAnnotations, isPending: updateInProgress } = useAnnotations();

  const [underAnalysisImage, setUnderAnalysisImage] = useState<
    ImageItem | undefined
  >();
  const {
    boundingBoxes,
    categoryId,
    imageId,
    addAnnotation,
    annotations,
    clearBoundingBox,
  } = useBoundStore();
  const { imageRef, rectRef, resetSelectedArea, initBoxDrawer } =
    useBoxDrawer();

  const changeUnderAnalysisImage: ChangeUnderAnalysisImage = (
    image: ImageItem
  ) => {
    if (updateInProgress) {
      return;
    }
    resetSelectedArea();
    handleSelectImage(image.id);
    setUnderAnalysisImage(image);
  };

  const enableConfirm = Boolean(
    imageId && categoryId && boundingBoxes.length && !updateInProgress
  );

  useEffect(() => {
    if (!images?.length) {
      return;
    }
    changeUnderAnalysisImage(images[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images]);

  useEffect(() => {
    if (!enableConfirm || updateInProgress) {
      return;
    }

    addAnnotation({
      boundingBoxes,
      categoryId,
    });
  }, [
    addAnnotation,
    boundingBoxes,
    categoryId,
    enableConfirm,
    updateInProgress,
  ]);

  const onConfirm = useCallback(() => {
    submitAnnotations({
      annotations,
      imageId,
    });
  }, [annotations, imageId, submitAnnotations]);

  const onDiscard = useCallback(() => {
    clearBoundingBox();
    addAnnotation({
      boundingBoxes: [],
      categoryId: "",
    });
    submitAnnotations({
      annotations: [],
      imageId,
    });
  }, [clearBoundingBox, addAnnotation, submitAnnotations, imageId]);

  const showLoader = Boolean(updateInProgress || fetchingImages);
  return {
    imageRef,
    rectRef,
    underAnalysisImage,
    changeUnderAnalysisImage,
    enableConfirm,
    images,
    initBoxDrawer,
    onConfirm,
    onDiscard,
    showLoader,
  };
};
