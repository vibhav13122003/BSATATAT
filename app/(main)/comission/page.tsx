"use client";

import React, { useState } from "react";
import { notification } from "antd";
import { Vendor } from "@/components/Comission";
import Sidebar from "@/components/layout/SideBar"; // Adjust path as needed
import Header from "@/components/layout/Header"; // Adjust path as needed
import CommissionTable from "@/components/Comission/ComissionTable";

const initialVendors: Vendor[] = [
  {
    key: "1",
    vendorName: "Physical Goods Vendor", // Added name for clarity
    vendorType: "Physical Goods Vendor",
    currentCommission: 12,
    status: "Active",
  },
  {
    key: "2",
    vendorName: "Restaurant Vendor", // Added name for clarity
    vendorType: "Restaurant Vendor",
    currentCommission: 18,
    status: "Active",
  },
  {
    key: "3",
    vendorName: "Kitchen/Small Home Business", // Added name for clarity
    vendorType: "Kitchen/Small Home Business",
    currentCommission: 20,
    status: "Active",
  },
];

const CommissionManagementPage: React.FC = () => {
  const [vendorData, setVendorData] = useState<Vendor[]>(initialVendors);

  const handleEditCommission = (key: string) => {
    setVendorData((prev) =>
      prev.map((vendor) =>
        vendor.key === key
          ? {
              ...vendor,
              isEditing: true,
              tempCommission: vendor.currentCommission,
            }
          : vendor
      )
    );
  };

  const handleSaveCommission = (key: string) => {
    setVendorData((prev) =>
      prev.map((vendor) => {
        if (vendor.key === key && vendor.tempCommission !== undefined) {
          notification.success({
            message: "Commission Updated",
            description: `Commission for ${vendor.vendorType} updated successfully.`,
            placement: "topRight",
          });
          return {
            ...vendor,
            currentCommission: vendor.tempCommission,
            isEditing: false,
            tempCommission: undefined,
          };
        }
        return vendor;
      })
    );
  };

  const handleCancelEdit = (key: string) => {
    setVendorData((prev) =>
      prev.map((vendor) =>
        vendor.key === key
          ? { ...vendor, isEditing: false, tempCommission: undefined }
          : vendor
      )
    );
  };

  const handleCommissionChange = (key: string, value: number) => {
    setVendorData((prev) =>
      prev.map((vendor) =>
        vendor.key === key ? { ...vendor, tempCommission: value } : vendor
      )
    );
  };

  return (
    <div className='flex h-screen bg-[#F5F2EA] font-sans'>
      <Sidebar />
      <div className='flex-1 flex flex-col overflow-y-auto'>
        <Header />
        <main className='flex-1 p-6 md:p-8'>
          <div className='max-w-7xl mx-auto'>
            <div className='mb-8'>
              <h1 className='text-3xl font-bold text-[#2B1810] mb-2'>
                Commission Management
              </h1>
              <p className='text-gray-600'>
                Manage commission rates for vendors and set global defaults.
              </p>
            </div>
            <CommissionTable
              vendors={vendorData}
              onEdit={handleEditCommission}
              onSave={handleSaveCommission}
              onCancel={handleCancelEdit}
              onCommissionChange={handleCommissionChange}
            />
          </div>
        </main>
      </div>
      <style jsx global>{`
        .ant-table-thead > tr > th {
          background-color: #f5f2ea !important;
          color: #2b1810 !important;
          font-weight: 600;
          border-bottom: 2px solid #e5e2da !important;
        }
        .ant-table-tbody > tr:hover > td {
          background-color: #fafaf9 !important;
        }
        .ant-pagination-item-active {
          background-color: #800000 !important;
          border-color: #800000 !important;
        }
        .ant-pagination-item-active a {
          color: white !important;
        }
      `}</style>
    </div>
  );
};

export default CommissionManagementPage;
