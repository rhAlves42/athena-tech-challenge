import axios, { AxiosResponse, GenericAbortSignal } from "axios";
import HTTP_METHODS from "../utils/httpsMethods";

type NextApiRequestParams = {
  method: HTTP_METHODS;
  endPoint: string;
  body?: any;
  params?: any;
  signal?: GenericAbortSignal;
};
const nextApiRequest = async <T>({
  endPoint,
  method,
  body,
  params,
  signal,
}: NextApiRequestParams) => {
  try {
    let data: AxiosResponse<T> = await axios({
      method,
      url: `/api/${endPoint}`,
      signal,
      data: body,
      params,
    });

    return data;
  } catch (error: any) {
    throw error;
  }
};

export default nextApiRequest;
