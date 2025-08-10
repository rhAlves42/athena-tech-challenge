import { useQuery, useQueryClient } from "@tanstack/react-query";

import { ImageList } from "@/schemas/image";
import { useBoundStore } from "@/store/store";
import { fetchImages } from "@/services/images/images";
import { useEffect } from "react";
import handleQueryEffects from "@/utils/handleQueryEffects";

const IMAGES = "images";

type UseImagesParams = {
  limit: number;
};

const useImages = ({ limit }: UseImagesParams) => {
  const { setImageId } = useBoundStore();
  const queryClient = useQueryClient();

  const queryCient = useQuery<ImageList>(
    [IMAGES, limit],
    ({ signal }) => fetchImages({ limit, signal }),
    {
      onSettled() {
        queryClient.removeQueries({
          queryKey: [IMAGES],
          type: "inactive",
        });
      },
    }
  );

  const handleSelectImage = (id: number) => {
    setImageId(id);
  };

  useEffect(() => {
    handleQueryEffects(queryCient);
  }, [queryCient]);

  return {
    queryCient,
    handleSelectImage,
  };
};

export { useImages };
