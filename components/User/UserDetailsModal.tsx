import React from "react";
import { Modal, Button, Avatar, Badge } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { User } from ".";

interface UserDetailsModalProps {
  user: User | null;
  visible: boolean;
  onClose: () => void;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({
  user,
  visible,
  onClose,
}) => {
  if (!user) return null;

  return (
    <Modal
      title='User Details'
      open={visible}
      onCancel={onClose}
      footer={[
        <Button key='close' onClick={onClose}>
          Close
        </Button>,
      ]}
      width={600}
    >
      <div className='space-y-6'>
        <div className='flex items-center gap-4 pb-4 border-b border-gray-200'>
          <Avatar size={64} src={user.avatar} icon={<UserOutlined />} />
          <div>
            <h3 className='text-xl font-semibold text-[#2B1810]'>
              {user.name}
            </h3>
            <Badge
              color={user.role === "Vendor" ? "#800000" : "#2B1810"}
              text={user.role}
            />
          </div>
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <div>
            <h4 className='font-medium text-[#2B1810] mb-2'>
              Contact Information
            </h4>
            <div className='space-y-2 text-sm'>
              <p>
                <span className='font-medium'>Email:</span> {user.email}
              </p>
              <p>
                <span className='font-medium'>Phone:</span> {user.phone}
              </p>
              <p>
                <span className='font-medium'>Joined:</span>{" "}
                {new Date(user.joinedOn).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div>
            <h4 className='font-medium text-[#2B1810] mb-2'>Order Summary</h4>
            <div className='space-y-2 text-sm'>
              <p>
                <span className='font-medium'>Total Orders:</span> {user.orders}
              </p>
              <p>
                <span className='font-medium'>Last Order:</span>{" "}
                {user.lastOrderDate
                  ? new Date(user.lastOrderDate).toLocaleDateString()
                  : "N/A"}
              </p>
              <p>
                <span className='font-medium'>Lifetime Spend:</span> $
                {user.lifetimeSpend?.toFixed(2) || "0.00"}
              </p>
            </div>
          </div>
        </div>

        <div className='pt-4 border-t border-gray-200'>
          <div className='flex items-center justify-between'>
            <span className='font-medium text-[#2B1810]'>Account Status:</span>
            <Badge
              status={user.status === "Active" ? "success" : "error"}
              text={user.status}
              className='font-medium'
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default UserDetailsModal;
