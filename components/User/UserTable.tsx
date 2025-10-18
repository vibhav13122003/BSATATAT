import React from "react";
import { Table, Avatar, Badge, Button } from "antd";
import {
  UserOutlined,
  EyeOutlined,
  StopOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { User } from ".";

interface UserTableProps {
  users: User[];
  onView: (user: User) => void;
  onSuspend: (user: User) => void;
  onDelete: (user: User) => void;
}

const UserTable: React.FC<UserTableProps> = ({
  users,
  onView,
  onSuspend,
  onDelete,
}) => {
  const columns = [
    {
      title: "Profile",
      dataIndex: "avatar",
      key: "avatar",
      width: 80,
      render: (avatar: string) => (
        <Avatar size={40} src={avatar} icon={<UserOutlined />} />
      ),
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (name: string) => (
        <span className='font-medium text-[#2B1810]'>{name}</span>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role: string) => (
        <Badge
          color={role === "Vendor" ? "#800000" : "#2B1810"}
          text={role}
          className='font-medium'
        />
      ),
    },
    {
      title: "Joined On",
      dataIndex: "joinedOn",
      key: "joinedOn",
      render: (date: string) => (
        <span>{new Date(date).toLocaleDateString()}</span>
      ),
    },
    {
      title: "Orders",
      dataIndex: "orders",
      key: "orders",
      render: (orders: number) => (
        <span className='font-medium text-[#2B1810]'>{orders}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Badge
          status={status === "Active" ? "success" : "error"}
          text={status}
          className='font-medium'
        />
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: User) => (
        <div className='flex gap-2'>
          <Button
            type='link'
            icon={<EyeOutlined />}
            onClick={() => onView(record)}
            className='text-[#800000] hover:text-[#600000]'
            size='small'
          >
            View
          </Button>
          <Button
            type='link'
            icon={<StopOutlined />}
            onClick={() => onSuspend(record)}
            className='text-orange-500 hover:text-orange-600'
            size='small'
          >
            Suspend
          </Button>
          <Button
            type='link'
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record)}
            className='text-red-500 hover:text-red-600'
            size='small'
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className='bg-white rounded-lg shadow-sm border border-gray-200'>
      {users.length > 0 ? (
        <Table
          columns={columns}
          dataSource={users}
          rowKey='id'
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} users`,
          }}
          className='rounded-lg overflow-hidden'
        />
      ) : (
        <div className='text-center py-16'>
          <img
            src='https://readdy.ai/api/search-image?query=minimalist%20illustration%20of%20user%20avatar%20icon%20with%20empty%20state%20design%20clean%20simple%20line%20art%20style%20light%20background%20modern%20flat%20design&width=200&height=200&seq=empty1&orientation=squarish'
            alt='No users found'
            className='w-32 h-32 mx-auto opacity-50 mb-6'
          />
          <h3 className='text-lg font-medium text-[#2B1810] mb-2'>
            No users found matching your criteria
          </h3>
          <p className='text-gray-500'>
            Try adjusting your search terms or filters
          </p>
        </div>
      )}
    </div>
  );
};

export default UserTable;
