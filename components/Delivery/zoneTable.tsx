import React from "react";
import { Table, Switch, Button } from "antd";
import { EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import { DeliveryZone } from "."; // Adjust path as needed

interface ZonesTableProps {
  zones: DeliveryZone[];
  onEdit: (zone: DeliveryZone) => void;
  onDelete: (zoneId: string) => void;
  onStatusChange: (zoneId: string, status: boolean) => void;
}

const ZonesTable: React.FC<ZonesTableProps> = ({
  zones,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const columns = [
    {
      title: "Zone Name",
      dataIndex: "name",
      key: "name",
      sorter: (a: DeliveryZone, b: DeliveryZone) =>
        a.name.localeCompare(b.name),
      render: (text: string) => (
        <span className='font-medium text-[#2B1810]'>{text}</span>
      ),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (text: string) => (
        <span className='text-gray-600 text-sm'>
          {text.length > 50 ? `${text.substring(0, 50)}...` : text}
        </span>
      ),
    },
    {
      title: "Vendors Assigned",
      dataIndex: "vendorsCount",
      key: "vendorsCount",
      align: "center" as const,
      render: (count: number) => (
        <span className='font-semibold text-[#2B1810]'>{count}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      align: "center" as const,
      render: (status: boolean, record: DeliveryZone) => (
        <Switch
          checked={status}
          onChange={(checked) => onStatusChange(record.id, checked)}
        />
      ),
    },
    {
      title: "Actions",
      key: "actions",
      align: "center" as const,
      render: (_: any, record: DeliveryZone) => (
        <div className='flex gap-2 justify-center'>
          <Button
            type='text'
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
            className='text-[#800000]'
          />
          <Button
            type='text'
            icon={<EyeOutlined />}
            className='text-gray-700'
          />
          <Button
            type='text'
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record.id)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className='bg-white rounded-lg border border-[#E5E2DA]'>
      <Table
        columns={columns}
        dataSource={zones}
        rowKey='id'
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} zones`,
        }}
        className='zones-table'
      />
    </div>
  );
};

export default ZonesTable;
