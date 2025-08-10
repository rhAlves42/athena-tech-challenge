import nextApiRequest from "@/lib/nextApiRequest";

import HTTP_METHODS from "@/utils/httpsMethods";
import NEXT_API_ENDPOINTS from "@/utils/nextApiEndpoints";
import { AnnotationSubmission } from "@/schemas/image-analyzer";

export const createAnnotations = (postData: AnnotationSubmission) => {
  return nextApiRequest<AnnotationSubmission>({
    endPoint: NEXT_API_ENDPOINTS.SUBMISSION,
    method: HTTP_METHODS.POST,
    body: postData,
  });
};
