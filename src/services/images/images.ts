import nextApiRequest from "@/lib/nextApiRequest";
import HTTP_METHODS from "@/utils/httpsMethods";
import NEXT_API_ENDPOINTS from "@/utils/nextApiEndpoints";

import { ImageList } from "@/schemas/image";

export const fetchImages = async ({
  limit,
  signal,
}: {
  limit: number;
  signal?: AbortSignal;
}): Promise<ImageList> => {
  const { data } = await nextApiRequest<ImageList>({
    endPoint: NEXT_API_ENDPOINTS.GET_UNALIZED_IMAGES,
    method: HTTP_METHODS.GET,
    signal,
    params: {
      limit,
    },
  });

  return data;
};
