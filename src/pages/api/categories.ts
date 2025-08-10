import type { NextApiRequest, NextApiResponse } from "next";
import {
  SERVER_API_ENDPOINTS,
  serverRequest,
  ServerResponse,
} from "@/lib/serverRequest";
import HTTP_METHODS from "@/utils/httpsMethods";
import { CategoryList } from "@/schemas/category";

const validateLimitParam = (limit: string | string[] | undefined) => {
  const isString = typeof limit === "string";
  const isNumber = !isNaN(Number(limit));

  const validLimit = isString && isNumber ? Number(limit) : undefined;

  return validLimit;
};

const validateQueryParam = (query: string | string[] | undefined) => {
  const isString = typeof query === "string";

  return isString ? query : undefined;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CategoryList>
) {
  const { limit, query } = req.query;

  const validLimit = validateLimitParam(limit);
  const validQuery = validateQueryParam(query);

  const response = await serverRequest<CategoryList>({
    method: HTTP_METHODS.GET,
    endPoint: SERVER_API_ENDPOINTS.CATEGORIES,
  });

  const mutateData = ({ data }: ServerResponse<CategoryList>) => {
    let filterdData = data;
    if (validQuery) {
      filterdData = filterdData.filter((cat) =>
        cat.name.toLocaleLowerCase().includes(validQuery.toLocaleLowerCase())
      );
    }
    if (validLimit) {
      filterdData = filterdData.filter((x) => Number(x.id) <= Number(limit));
    }

    return filterdData;
  };

  const result = mutateData(response);

  res.status(response.status).json(result);
}
