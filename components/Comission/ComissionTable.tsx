import React from "react";
import { Table, Input, Button, Badge } from "antd";
import { EditOutlined, CheckOutlined, CloseOutlined } from "@ant-design/icons";
import { Vendor } from "."; // Adjust path as needed

interface CommissionTableProps {
  vendors: Vendor[];
  onEdit: (key: string) => void;
  onSave: (key: string) => void;
  onCancel: (key: string) => void;
  onCommissionChange: (key: string, value: number) => void;
}

const CommissionTable: React.FC<CommissionTableProps> = ({
  vendors,
  onEdit,
  onSave,
  onCancel,
  onCommissionChange,
}) => {
  const getStatusBadge = (status: string) => {
    const config = {
      Active: { color: "#52c41a", text: "Active" },
      Inactive: { color: "#f5222d", text: "Inactive" },
      Pending: { color: "#faad14", text: "Pending" },
    };
    const statusConfig = config[status as keyof typeof config];
    return <Badge color={statusConfig.color} text={statusConfig.text} />;
  };

  const columns = [
    {
      title: "Vendor Type",
      dataIndex: "vendorType",
      key: "vendorType",
      sorter: (a: Vendor, b: Vendor) =>
        a.vendorType.localeCompare(b.vendorType),
      render: (text: string) => (
        <span className='font-medium text-gray-900'>{text}</span>
      ),
    },
    {
      title: "Current Commission %",
      dataIndex: "currentCommission",
      key: "currentCommission",
      render: (commission: number, record: Vendor) => {
        if (record.isEditing) {
          return (
            <div className='flex items-center gap-2'>
              <Input
                type='number'
                value={record.tempCommission}
                onChange={(e) =>
                  onCommissionChange(
                    record.key,
                    parseFloat(e.target.value) || 0
                  )
                }
                className='w-20 text-sm'
                min={0}
                max={100}
                suffix='%'
              />
              <Button
                type='text'
                size='small'
                icon={<CheckOutlined />}
                onClick={() => onSave(record.key)}
                className='text-green-600 hover:text-green-700'
              />
              <Button
                type='text'
                size='small'
                icon={<CloseOutlined />}
                onClick={() => onCancel(record.key)}
                className='text-red-600 hover:text-red-700'
              />
            </div>
          );
        }
        return (
          <div className='flex items-center gap-2'>
            <span className='font-medium'>{commission}%</span>
            <Button
              type='text'
              size='small'
              icon={<EditOutlined />}
              onClick={() => onEdit(record.key)}
              className='text-blue-600 hover:text-blue-700'
            />
          </div>
        );
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => getStatusBadge(status),
    },
  ];

  return (
    <div className='bg-white rounded-lg shadow-sm border border-[#E5E2DA]'>
      <div className='p-6 border-b border-[#E5E2DA]'>
        <h2 className='text-xl font-semibold text-[#2B1810]'>
          Vendor Commission Rates
        </h2>
        <p className='text-gray-600 mt-1'>
          Manage individual commission rates for each vendor
        </p>
      </div>
      <div className='p-6'>
        <Table
          columns={columns}
          dataSource={vendors}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} vendors`,
          }}
          rowClassName='hover:bg-gray-50 transition-colors'
        />
      </div>
    </div>
  );
};

export default CommissionTable;
