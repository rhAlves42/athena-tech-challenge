import { Skeleton, Space } from "antd";

const ListSkeleton = () => {
  return (
    <Space className="flex flex-col">
      <div className="flex justify-between flex-col w-full mt-12 gap-2">
        <Skeleton.Input active size="small" />
        <Skeleton.Input active size="small" />
        <Skeleton.Input active size="small" />
        <Skeleton.Input active size="small" />
        <Skeleton.Input active size="small" />
      </div>
    </Space>
  );
};

export default ListSkeleton;
