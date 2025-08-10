import { useBoundStore } from "@/store/store";
import BoxDrawer, {
  BoxDrawerProps,
} from "@/features/img-analyzer/components/box-drawer/box-drawer";
import useBoxDrawer from "@/hooks/use-box-drawer/use-box-drawer";
import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";

jest.mock("@/store/store", () => ({
  useBoundStore: jest.fn(),
}));

const useBoundStoreMock = jest.mocked(useBoundStore);

const UNDER_ANALYSIS_IMAGE = {
  id: 9,
  url: "https://sports-cdn.rmdevops.com/social-posts-images/fec0579b90316159d7e4911cc0efe6e7.jpg",
};

const Wrapper = (props: BoxDrawerProps) => {
  return <BoxDrawer {...props} />;
};

describe("use-box-drawer", () => {
  beforeEach(() => {
    useBoundStoreMock.mockClear();
  });

  const setup = () => {
    useBoundStoreMock.mockReturnValue({
      addBoundingBox: jest.fn(),
      clearBoundingBox: jest.fn(),
    });

    const { result, rerender, unmount } = renderHook(() => useBoxDrawer());
    const { imageRef, initBoxDrawer, rectRef, resetSelectedArea } =
      result.current;

    const componentRerender = render(
      <Wrapper
        imageRef={imageRef}
        initBoxDrawer={initBoxDrawer}
        rectRef={rectRef}
        underAnalysisImage={UNDER_ANALYSIS_IMAGE}
      />
    );

    return {
      componentRerender,
      initBoxDrawer,
      rerender,
      unmount,
      resetSelectedArea,
      result,
    };
  };

  it("should remove selection after calling resetSelectedArea", () => {
    const { resetSelectedArea } = setup();

    resetSelectedArea();

    expect(screen.getByTestId("selector").style.display).toStrictEqual("none");
  });

  it("should update the selector attr after user draw", () => {
    const { rerender, result, initBoxDrawer, componentRerender } = setup();
    initBoxDrawer();
    const LAYER_VALUES = {
      X: 80,
      Y: 80,
    };
    const { rectRef } = result.current;
    const image = screen.getByAltText("Under analyze image");

    expect(rectRef.current?.getAttributeNS(null, "x")).toStrictEqual(null);
    expect(rectRef.current?.getAttributeNS(null, "y")).toStrictEqual(null);

    fireEvent.pointerMove(image, {
      layerY: LAYER_VALUES.Y,
      layerX: LAYER_VALUES.X,
      pointerId: 1,
      pointerType: "mouse",
    });

    componentRerender.container;
    rerender();

    const { rectRef: rectRefAfterUpdate } = result.current;
    expect(rectRefAfterUpdate.current?.getAttributeNS(null, "x")).toStrictEqual(
      String(LAYER_VALUES.X)
    );
    expect(rectRefAfterUpdate.current?.getAttributeNS(null, "y")).toStrictEqual(
      String(LAYER_VALUES.Y)
    );
  });
});
