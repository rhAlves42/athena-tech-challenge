import { createAnnotations } from "@/services/annotations/annotations";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

const useAnnotations = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createAnnotations,
    onSuccess() {
      toast("Annotation updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["images"] });
    },
  });
  return {
    submitAnnotations: mutate,
    isPending,
  };
};

export { useAnnotations };
