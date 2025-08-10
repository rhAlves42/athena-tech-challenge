import { CategoryList } from "@/schemas/category";
import ListSkelleton from "./list-skeleton";
import { Alert, Button, List, Typography } from "antd";
import { AnnotationsActions } from "@/store/types";
import { useCategoryIdSelector } from "@/store/annotation/selector";

type ListComponentProps = {
  isLoading: boolean;
  isError: boolean;
  categories: CategoryList;
  handleSelectCategory: AnnotationsActions["setCategoryId"];
};
const ListComponent: React.FC<ListComponentProps> = ({
  categories,
  isError,
  isLoading,
  handleSelectCategory,
}) => {
  const selectedCategory = useCategoryIdSelector();
  const onClick = (id: string) => {
    return () => {
      handleSelectCategory(id);
    };
  };
  if (isLoading) {
    return <ListSkelleton />;
  }
  if (isError) {
    return (
      <Alert
        message="Error listing categories"
        description="An errror happened while retriving categories, try again latter"
        type="error"
      />
    );
  }
  return (
    <List
      dataSource={categories}
      className="!mt-4"
      renderItem={(item) => (
        <Button
          type={item.id === selectedCategory ? "primary" : "text"}
          block
          key={item.id}
          className="!justify-start !py-4 !px-2"
          onClick={onClick(item.id)}
        >
          <Typography.Text className="text-left">{item.name}</Typography.Text>
        </Button>
      )}
    />
  );
};

export default ListComponent;
