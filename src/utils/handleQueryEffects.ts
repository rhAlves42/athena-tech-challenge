import { UseQueryResult } from "@tanstack/react-query";
import { toast } from "react-toastify";

const handleQueryEffects = <T>(queryCient: UseQueryResult<T>) => {
  if (queryCient.isError) {
    toast.error("Failed to complete this action");
    return;
  }
};

export default handleQueryEffects;
