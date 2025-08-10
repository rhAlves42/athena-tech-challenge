/* eslint-disable @next/next/no-img-element */
import { Skeleton, Space } from "antd";
import React, { forwardRef } from "react";

type ImageDisplayerProps = {
  imgSrc?: string;
  initBoxDrawer: () => void;
};

const ImageDisplayer = forwardRef<HTMLImageElement, ImageDisplayerProps>(
  ({ imgSrc, initBoxDrawer }, ref) => {
    if (!imgSrc) {
      return (
        <Space>
          <Skeleton.Image />
        </Space>
      );
    }

    const onLoad: React.ReactEventHandler<HTMLImageElement> = () => {
      initBoxDrawer();
    };
    return (
      <img
        ref={ref}
        src={imgSrc}
        alt="Under analyze image"
        className="max-w-full max-h-full object-contain justify-center"
        id="under-analyse-img"
        draggable="false"
        onLoad={onLoad}
      />
    );
  }
);

ImageDisplayer.displayName = "ImageDisplayer";

export default ImageDisplayer;
