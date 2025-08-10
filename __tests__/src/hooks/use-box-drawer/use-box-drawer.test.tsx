import { useBoundStore } from "@/store/store";
import BoxDrawer, {
  BoxDrawerProps,
} from "@/features/img-analyzer/components/box-drawer/box-drawer";
import useBoxDrawer from "@/hooks/use-box-drawer/use-box-drawer";
import { act, render, renderHook, screen } from "@testing-library/react";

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

const LAYER_VALUES = {
  POINTER_DOWN: {
    X: 50,
    Y: 50,
  },
  POINTER_MOVE: {
    X: 80,
    Y: 80,
  },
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

  const setupEventBased = () => {
    const { result } = setup();

    const mockSetAttributeNS = jest.fn();
    const addEventListenerMock = jest.fn();
    const mockStyle = { display: "" };

    const mockRect = {
      setAttributeNS: mockSetAttributeNS,
      style: mockStyle,
    };

    const mockImage = {
      addEventListener: addEventListenerMock,
      removeEventListener: jest.fn(),
    };

    act(() => {
      Object.defineProperty(result.current.rectRef, "current", {
        value: mockRect,
      });
      Object.defineProperty(result.current.imageRef, "current", {
        value: mockImage,
      });
    });

    act(() => {
      result.current.initBoxDrawer();
    });

    return {
      mockSetAttributeNS,
      mockImage,
    };
  };

  it("should remove selection after calling resetSelectedArea", () => {
    const { resetSelectedArea } = setup();

    resetSelectedArea();

    expect(screen.getByTestId("selector").style.display).toStrictEqual("none");
  });

  it("should update  attr after user clicks in the image", () => {
    const { mockImage, mockSetAttributeNS } = setupEventBased();

    const pointerDownCallback = mockImage.addEventListener.mock.calls.find(
      ([eventName]) => eventName === "pointerdown"
    )[1];

    act(() => {
      pointerDownCallback({
        layerX: LAYER_VALUES.POINTER_DOWN.X,
        layerY: LAYER_VALUES.POINTER_DOWN.Y,
        preventDefault: jest.fn(),
      });
    });

    expect(mockSetAttributeNS).toHaveBeenCalled();

    expect(mockSetAttributeNS).toHaveBeenCalledWith(
      null,
      "x",
      String(LAYER_VALUES.POINTER_DOWN.X)
    );
    expect(mockSetAttributeNS).toHaveBeenCalledWith(
      null,
      "y",
      String(LAYER_VALUES.POINTER_DOWN.Y)
    );
  });
});
