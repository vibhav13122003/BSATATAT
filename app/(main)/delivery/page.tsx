"use client";

import React, { useState } from "react";
import { Button, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { DeliveryZone } from "@/components/Delivery";
import Sidebar from "@/components/layout/SideBar"; // Adjust path as needed
import Header from "@/components/layout/Header"; // Adjust path as needed
import ZonesTable from "@/components/Delivery/zoneTable";
import ZoneModal from "@/components/Delivery/zoneModal";
import InfoFooter from "@/components/Delivery/infoFooter";

const initialZones: DeliveryZone[] = [
  {
    id: "1",
    name: "Downtown Core",
    description: "Central business district area",
    vendorsCount: 12,
    status: true,
  },
  {
    id: "2",
    name: "Riverside District",
    description: "Waterfront residential area",
    vendorsCount: 8,
    status: true,
  },
  {
    id: "3",
    name: "University Quarter",
    description: "Campus and surrounding neighborhoods",
    vendorsCount: 15,
    status: false,
  },
  {
    id: "4",
    name: "Industrial Park",
    description: "Business and manufacturing zone",
    vendorsCount: 5,
    status: true,
  },
  {
    id: "5",
    name: "Suburban Heights",
    description: "Residential suburban communities",
    vendorsCount: 20,
    status: true,
  },
];

const DeliveryZonesPage: React.FC = () => {
  const [zones, setZones] = useState<DeliveryZone[]>(initialZones);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingZone, setEditingZone] = useState<DeliveryZone | null>(null);

  const handleOpenModal = (zone: DeliveryZone | null) => {
    setEditingZone(zone);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setEditingZone(null);
  };

  const handleSaveZone = (zoneData: { name: string; description: string }) => {
    if (editingZone) {
      // Update existing zone
      setZones(
        zones.map((zone) =>
          zone.id === editingZone.id ? { ...zone, ...zoneData } : zone
        )
      );
      message.success("Zone updated successfully");
    } else {
      // Create new zone
      const newZone: DeliveryZone = {
        id: Date.now().toString(),
        ...zoneData,
        vendorsCount: 0,
        status: true,
      };
      setZones([...zones, newZone]);
      message.success("Zone created successfully");
    }
    handleCloseModal();
  };

  const handleDeleteZone = (zoneId: string) => {
    setZones(zones.filter((zone) => zone.id !== zoneId));
    message.success("Zone deleted successfully");
  };

  const handleStatusChange = (zoneId: string, status: boolean) => {
    setZones(
      zones.map((zone) => (zone.id === zoneId ? { ...zone, status } : zone))
    );
  };

  return (
    <div className='flex h-screen bg-[#F5F2EA] font-sans'>
      <Sidebar />
      <div className='flex-1 flex flex-col overflow-y-auto'>
        <Header />
        <main className='flex-1 p-6 md:p-8'>
          <div className='max-w-7xl mx-auto'>
            <div className='flex justify-between items-center mb-6'>
              <h1 className='text-2xl font-bold text-[#2B1810]'>
                Delivery Zones Management
              </h1>
              <Button
                type='primary'
                icon={<PlusOutlined />}
                onClick={() => handleOpenModal(null)}
                className='bg-[#800000] hover:bg-[#600000]'
              >
                Add New Zone
              </Button>
            </div>
            <ZonesTable
              zones={zones}
              onEdit={(zone) => handleOpenModal(zone)}
              onDelete={handleDeleteZone}
              onStatusChange={handleStatusChange}
            />
            <InfoFooter />
          </div>
        </main>
      </div>

      <ZoneModal
        visible={isModalVisible}
        editingZone={editingZone}
        onSave={handleSaveZone}
        onCancel={handleCloseModal}
      />

      <style jsx global>{`
        .zones-table .ant-table-thead > tr > th {
          background-color: #f8f6f2;
          border-bottom: 2px solid #e5e2da;
        }
        .ant-switch-checked {
          background-color: #800000 !important;
        }
      `}</style>
    </div>
  );
};

export default DeliveryZonesPage;
