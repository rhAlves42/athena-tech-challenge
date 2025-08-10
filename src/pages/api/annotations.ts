import type { NextApiRequest, NextApiResponse } from "next";
import { SERVER_API_ENDPOINTS, serverRequest } from "@/lib/serverRequest";
import HTTP_METHODS from "@/utils/httpsMethods";
import { AnnotationSubmission } from "@/schemas/image-analyzer";

type Response = AnnotationSubmission;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response>
) {
  const response = await serverRequest<Response>({
    method: HTTP_METHODS.POST,
    endPoint: SERVER_API_ENDPOINTS.SUBMISSION,
    req,
  });

  res.status(response.status).json(response.data);
}
