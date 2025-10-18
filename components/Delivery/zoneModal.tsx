import React, { useState, useEffect } from "react";
import { Modal, Input, message } from "antd";
import { DeliveryZone } from "."; // Adjust path as needed

interface ZoneModalProps {
  visible: boolean;
  editingZone: DeliveryZone | null;
  onSave: (zoneData: { name: string; description: string }) => void;
  onCancel: () => void;
}

const ZoneModal: React.FC<ZoneModalProps> = ({
  visible,
  editingZone,
  onSave,
  onCancel,
}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingZone) {
      setName(editingZone.name);
      setDescription(editingZone.description);
    } else {
      setName("");
      setDescription("");
    }
  }, [editingZone, visible]);

  const handleOk = () => {
    if (!name.trim()) {
      message.error("Zone name is required");
      return;
    }
    onSave({ name, description });
  };

  return (
    <Modal
      title={editingZone ? "Edit Delivery Zone" : "Add New Delivery Zone"}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText='Save'
      okButtonProps={{ className: "bg-[#800000] hover:bg-[#600000]" }}
    >
      <div className='space-y-4 py-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Zone Name *
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Enter zone name'
          />
        </div>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Zone Description
          </label>
          <Input.TextArea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder='Enter zone description (optional)'
            rows={3}
          />
        </div>
      </div>
    </Modal>
  );
};

export default ZoneModal;
