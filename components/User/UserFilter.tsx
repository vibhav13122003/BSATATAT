import React from "react";
import { Input, Select } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const { Option } = Select;

interface UserFiltersProps {
  searchTerm: string;
  roleFilter: string;
  statusFilter: string;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

const UserFilters: React.FC<UserFiltersProps> = ({
  searchTerm,
  roleFilter,
  statusFilter,
  onSearchChange,
  onRoleChange,
  onStatusChange,
}) => {
  return (
    <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-8'>
      <div className='flex gap-4 items-center'>
        <div className='flex-1'>
          <Input
            placeholder='Search by name, email, or phone'
            prefix={<SearchOutlined className='text-gray-400' />}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className='text-sm border-gray-300'
            size='large'
          />
        </div>
        <Select
          placeholder='Role'
          allowClear
          value={roleFilter}
          onChange={onRoleChange}
          className='w-40'
          size='large'
        >
          <Option value='Customer'>Customer</Option>
          <Option value='Vendor'>Vendor</Option>
        </Select>
        <Select
          placeholder='Status'
          allowClear
          value={statusFilter}
          onChange={onStatusChange}
          className='w-40'
          size='large'
        >
          <Option value='Active'>Active</Option>
          <Option value='Suspended'>Suspended</Option>
        </Select>
      </div>
    </div>
  );
};

export default UserFilters;
