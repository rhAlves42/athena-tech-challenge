import type { NextApiRequest, NextApiResponse } from "next";
import {
  SERVER_API_ENDPOINTS,
  serverRequest,
  ServerResponse,
} from "@/lib/serverRequest";
import HTTP_METHODS from "@/utils/httpsMethods";

import { ImageList } from "@/schemas/image";
import validateLimitParam from "@/utils/validateLimitParam";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ImageList>
) {
  const { limit } = req.query;

  const validLimit = validateLimitParam(limit);
  const response = await serverRequest<ImageList>({
    method: HTTP_METHODS.GET,
    endPoint: SERVER_API_ENDPOINTS.GET_UNALIZED_IMAGES,
  });

  const mutateData = ({ data }: ServerResponse<ImageList>) => {
    let filterdData = data;

    if (validLimit) {
      filterdData = filterdData.filter((x) => Number(x.id) <= Number(limit));
    }

    return filterdData;
  };
  const result = mutateData(response);

  res.status(response.status).json(result);
}
