"use client";
import { Spin } from "antd";

import ImageQueue from "./image-queue/image-queue";
import CategoryList from "./categories-list/categories-list";
import BoxDrawer from "./box-drawer/box-drawer";
import { useImageAnalyzer } from "@/hooks/use-image-analyzer/use-image-analyzer";

export const Layout = () => {
  const {
    imageRef,
    rectRef,
    images,
    enableConfirm,
    onConfirm,
    underAnalysisImage,
    changeUnderAnalysisImage,
    initBoxDrawer,
    onDiscard,
    showLoader,
  } = useImageAnalyzer();

  return (
    <div className="max-w-[1000px] mx-auto my-0 p-5">
      <Spin fullscreen size="large" spinning={showLoader} />
      <div className="flex w-full h-[600px] box-border mx-auto my-0">
        <BoxDrawer
          imageRef={imageRef}
          rectRef={rectRef}
          underAnalysisImage={underAnalysisImage}
          initBoxDrawer={initBoxDrawer}
        />
        <div className="w-[300px] bg-[#f0f0f0] flex flex-col box-border p-5">
          <CategoryList
            enableConfirm={enableConfirm}
            onConfirm={onConfirm}
            onDiscard={onDiscard}
          />
        </div>
      </div>
      <div className="w-full max-w-[1400px] bg-[#f0f0f0] box-border mt-5 mb-0 mx-auto p-5">
        <ImageQueue
          images={images}
          changeUnderAnalysisImage={changeUnderAnalysisImage}
        />
      </div>
    </div>
  );
};
