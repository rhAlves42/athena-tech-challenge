import { useQuery, useQueryClient } from "@tanstack/react-query";

import { CategoryList } from "@/schemas/category";
import { useEffect, useState } from "react";
import { useBoundStore } from "@/store/store";
import { fetchCategories } from "@/services/categories/categories";

import handleQueryEffects from "@/utils/handleQueryEffects";

const CATEGORIES = "categories";

const useCategories = () => {
  const { setCategoryId } = useBoundStore();
  const queryClient = useQueryClient();
  const [query, setQuery] = useState<string>("");
  const [limit] = useState(10);

  const handleSelectCategory = (id: string) => {
    setCategoryId(id);
  };
  const onSearch = (newValue: string) => {
    setCategoryId("");
    setQuery(newValue);
  };

  const queryCient = useQuery<CategoryList>(
    [CATEGORIES, limit, query],
    ({ signal }) => fetchCategories({ limit, signal, query }),
    {
      onSettled() {
        queryClient.removeQueries({
          queryKey: [CATEGORIES],
          type: "inactive",
        });
      },
    }
  );

  useEffect(() => {
    handleQueryEffects(queryCient);
  }, [queryCient]);

  return {
    queryCient,
    onSearch,
    query,
    handleSelectCategory,
  };
};

export { useCategories, fetchCategories };
