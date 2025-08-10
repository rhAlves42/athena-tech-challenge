import { ImageItem } from "@/schemas/image";
import { RefObject } from "react";
import ImageDisplayer from "./image-displayer";

export type BoxDrawerProps = {
  imageRef: RefObject<HTMLImageElement>;
  rectRef: RefObject<SVGRectElement>;
  underAnalysisImage: ImageItem | undefined;
  initBoxDrawer: () => void;
};

const BoxDrawer: React.FC<BoxDrawerProps> = ({
  imageRef,
  rectRef,
  underAnalysisImage,
  initBoxDrawer,
}) => {
  const imgSrc = underAnalysisImage?.url;
  return (
    <div className="flex-1 bg-[black] flex justify-center items-center overflow-hidden relative">
      <ImageDisplayer
        ref={imageRef}
        imgSrc={imgSrc}
        initBoxDrawer={initBoxDrawer}
      />
      <svg className="top-0 left-0 absolute w-full h-full pointer-events-none">
        <rect
          data-testid="selector"
          ref={rectRef}
          fill="rgba(255, 0, 0, 0.15)"
          stroke="red"
          strokeWidth="2"
          style={{ display: "none" }}
        />
      </svg>
    </div>
  );
};

export default BoxDrawer;
