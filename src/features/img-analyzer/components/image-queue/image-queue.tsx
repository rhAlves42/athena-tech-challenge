/* eslint-disable @next/next/no-img-element */
import { ChangeUnderAnalysisImage } from "@/hooks/use-image-analyzer/types";
import { useImages } from "@/hooks/use-image/use-image";
import { ImageItem, ImageList } from "@/schemas/image";
import { Typography } from "antd";

import { useMemo } from "react";

type ImageQueueProps = {
  changeUnderAnalysisImage: ChangeUnderAnalysisImage;
  images: ImageList | undefined;
};
const ImageQueue: React.FC<ImageQueueProps> = ({
  changeUnderAnalysisImage,
  images,
}) => {
  const handleImageSelection = (image: ImageItem) => {
    return () => {
      changeUnderAnalysisImage(image);
    };
  };

  const imageList = useMemo(() => {
    if (!images?.length) {
      return <></>;
    }
    return images.map((img) => (
      <li
        key={img.id}
        className="w-[100px] h-[100px] bg-[#ddd] flex justify-center items-center text-sm text-center cursor-pointer mr-2.5"
        onClick={handleImageSelection(img)}
      >
        <img src={img.url} alt="unclassified image" />
      </li>
    ));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images]);

  return (
    <div className="overflow-x-scroll">
      <Typography.Title level={3}>Next images in queue:</Typography.Title>
      <ul className="flex list-none overflow-x-scroll m-0 p-0">{imageList}</ul>
    </div>
  );
};
export default ImageQueue;
