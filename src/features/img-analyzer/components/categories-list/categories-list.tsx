import { Button, Input, Typography } from "antd";

import { CategoryList as TCategoryList } from "@/schemas/category";
import { useCategories } from "@/hooks/use-categories/use-categories";
import ListComponent from "./list";

type CategoryListProps = {
  enableConfirm: boolean;
  onConfirm: () => void;
  onDiscard: () => void;
};
const CategoryList: React.FC<CategoryListProps> = ({
  enableConfirm,
  onConfirm,
  onDiscard,
}) => {
  const {
    queryCient: { data: categories, isLoading, isError },
    onSearch,
    handleSelectCategory,
  } = useCategories();

  return (
    <div className="flex flex-col items-center">
      <Input.Search
        placeholder="Search options"
        allowClear
        enterButton="Search"
        size="large"
        onSearch={onSearch}
      />

      <ListComponent
        handleSelectCategory={handleSelectCategory}
        categories={categories as TCategoryList}
        isError={isError}
        isLoading={isLoading}
      />

      <div className="flex w-full justify-between mt-8">
        <Button type="primary" disabled={!enableConfirm} onClick={onConfirm}>
          <Typography.Text className="text-left !text-white">
            Confirm
          </Typography.Text>
        </Button>
        <Button onClick={onDiscard}>Discard</Button>
      </div>
    </div>
  );
};

export default CategoryList;
