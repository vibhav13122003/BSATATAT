import React from "react";
import { Modal } from "antd";
import { User } from ".";

interface ConfirmActionModalProps {
  visible: boolean;
  type: "suspend" | "delete";
  user: User | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmActionModal: React.FC<ConfirmActionModalProps> = ({
  visible,
  type,
  user,
  onConfirm,
  onCancel,
}) => {
  const isSuspend = type === "suspend";
  const title = isSuspend ? "Suspend User" : "Delete User Account";
  const okText = isSuspend ? "Suspend" : "Delete";
  const content = isSuspend
    ? `Are you sure you want to suspend ${user?.name}? They will not be able to access their account until reactivated.`
    : `Are you sure you want to permanently delete ${user?.name}'s account? This action cannot be undone.`;

  return (
    <Modal
      title={title}
      open={visible}
      onOk={onConfirm}
      onCancel={onCancel}
      okText={okText}
      okButtonProps={{ danger: true }}
    >
      <p className='text-[#2B1810]'>{content}</p>
    </Modal>
  );
};

export default ConfirmActionModal;
