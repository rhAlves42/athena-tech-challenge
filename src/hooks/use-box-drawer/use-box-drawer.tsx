import { useCallback, useEffect, useRef } from "react";
import { useBoundStore } from "@/store/store";
import { BoundingBox } from "@/schemas/image-analyzer";

export default function useBoxDrawer() {
  const rectRef = useRef<SVGRectElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const { addBoundingBox, clearBoundingBox } = useBoundStore();
  const startCoords = useRef({ x: 0, y: 0 });

  const stopDrag = useCallback(() => {
    imageRef.current?.removeEventListener("pointermove", handleMove);
    window.removeEventListener("pointerup", stopDrag);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const drawRect = (data: BoundingBox, hide?: boolean) => {
    if (!rectRef.current) return;

    console.log("draw rect", data);
    const { topLeftX, topLeftY, width, height } = data;

    rectRef.current.setAttributeNS(null, "x", String(topLeftX));
    rectRef.current.setAttributeNS(null, "y", String(topLeftY));
    rectRef.current.setAttributeNS(null, "width", String(width));
    rectRef.current.setAttributeNS(null, "height", String(height));
    rectRef.current.style.display = hide ? "none" : "block";
  };

  const handleUpdateSelectedArea = useCallback(
    (data: BoundingBox) => {
      if (!rectRef.current) return;

      addBoundingBox(data);
      drawRect(data);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rectRef]
  );

  const handleMove = useCallback(
    (ev: PointerEvent) => {
      const currentX = startCoords.current.x;
      const currentY = startCoords.current.y;

      let topLeftX = ev.layerX;
      let topLeftY = ev.layerY;
      let width = currentX - topLeftX;
      let height = currentY - topLeftY;

      if (width < 0) {
        topLeftX += width;
        width = Math.abs(width);
      }
      if (height < 0) {
        topLeftY += height;
        height = Math.abs(height);
      }

      handleUpdateSelectedArea({ topLeftX, topLeftY, width, height });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [startCoords.current]
  );

  const handleStart = useCallback(
    (ev: PointerEvent) => {
      if (!imageRef.current) return;
      startCoords.current = {
        x: ev.layerX,
        y: ev.layerY,
      };
      handleUpdateSelectedArea({
        topLeftX: startCoords.current.x,
        topLeftY: startCoords.current.y,
        width: 0,
        height: 0,
      });

      imageRef.current.addEventListener("pointermove", handleMove);
      window.addEventListener("pointerup", stopDrag);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [startCoords]
  );

  const initBoxDrawer = useCallback(() => {
    if (!imageRef.current) {
      return;
    }

    clearBoundingBox();

    imageRef.current.addEventListener("pointerdown", handleStart);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageRef.current]);

  const resetSelectedArea = () => {
    clearBoundingBox();
    drawRect(
      {
        height: 0,
        width: 0,
        topLeftX: 0,
        topLeftY: 0,
      },
      true
    );
  };

  useEffect(() => {
    const img = imageRef.current;

    return () => {
      img?.removeEventListener("pointerdown", handleStart);
      img?.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", stopDrag);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageRef]);

  return {
    imageRef,
    rectRef,
    resetSelectedArea,
    initBoxDrawer,
  };
}
