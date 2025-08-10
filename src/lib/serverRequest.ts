import { GetServerSidePropsContext, NextApiRequest } from "next";
import axios, { AxiosResponse } from "axios";
import HTTP_METHODS from "../utils/httpsMethods";

interface ServerRequest {
  method: HTTP_METHODS;
  endPoint: string;
  context?: GetServerSidePropsContext;
  req?: NextApiRequest;
}

export interface ServerResponse<T> {
  data: T;
  status: number;
}

export const SERVER_API_ENDPOINTS = {
  GET_UNALIZED_IMAGES: process.env.NEXT_PUBLIC_IMAGE_URL ?? "",
  CATEGORIES: process.env.NEXT_PUBLIC_CATEGORY_URL ?? "",
  SUBMISSION: process.env.NEXT_PUBLIC_SUBMISSION ?? "",
};

export const serverRequest = async <T>({
  method,
  endPoint,
  req,
}: ServerRequest): Promise<ServerResponse<T>> => {
  try {
    const axiosResponse: AxiosResponse<T> = await axios({
      method,
      url: endPoint,
      data: req?.body,
      headers: {
        "Content-Type": "application/json",
      },
    });

    return { data: axiosResponse.data, status: axiosResponse.status };
  } catch (error: any) {
    return {
      data: error.response?.data,
      status: error.response?.status ?? 500,
    };
  }
};
