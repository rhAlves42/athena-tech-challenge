import nextApiRequest from "@/lib/nextApiRequest";
import HTTP_METHODS from "@/utils/httpsMethods";
import NEXT_API_ENDPOINTS from "@/utils/nextApiEndpoints";
import { CategoryList } from "@/schemas/category";

export const fetchCategories = async ({
  limit,
  signal,
  query,
}: {
  limit: number;
  signal?: AbortSignal;
  query: string;
}): Promise<CategoryList> => {
  const { data } = await nextApiRequest<CategoryList>({
    endPoint: NEXT_API_ENDPOINTS.CATEGORIES,
    method: HTTP_METHODS.GET,
    signal,
    params: {
      limit,
      query,
    },
  });

  return data;
};
