"use client";

import { useState } from "react";
import { Vendor } from "@/components/Vendor";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { AddVendorForm } from "@/components/Vendor/AddVendorForm";
import { Modal } from "@/components/ui/Modal";
import { VendorTable } from "@/components/Vendor/VendorTable";
import { Plus, UtensilsCrossed, ShoppingCart, Home } from "lucide-react";
import Sidebar from "@/components/layout/SideBar";
import Header from "@/components/layout/Header";

// Updated Mock Data
const allVendors: Vendor[] = [
  {
    id: "1",
    name: "Golden Spice Restaurant",
    type: "Restaurant",
    status: "Pending",
    commission: 15,
    deliveryZones: [],
    icon: UtensilsCrossed,
  },
  {
    id: "2",
    name: "Fresh Market Store",
    type: "Physical Goods",
    status: "Active",
    commission: 12,
    deliveryZones: [
      { id: "z1", name: "Mumbai", color: "bg-blue-500" },
      { id: "z2", name: "London", color: "bg-green-500" },
      { id: "z3", name: "Goa", color: "bg-purple-500" },
      { id: "z4", name: "Delhi", color: "bg-orange-500" },
    ],
    icon: ShoppingCart,
  },
  {
    id: "3",
    name: "Home Kitchen Delights",
    type: "Kitchen",
    status: "Suspended",
    commission: 18,
    deliveryZones: [
      { id: "z1", name: "Mumbai", color: "bg-blue-500" },
      { id: "z2", name: "Goa", color: "bg-purple-500" },
    ],
    icon: Home,
  },
];

export default function VendorManagementPage() {
  const [activeTab, setActiveTab] = useState("Pending Approval");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ START: ADD THIS MISSING LOGIC BACK
  const TABS = [
    { label: "Pending Approval", status: "Pending" },
    { label: "Active Vendors", status: "Active" },
    { label: "Suspended Vendors", status: "Suspended" },
  ];

  const getFilteredVendors = () => {
    const currentStatus = TABS.find((t) => t.label === activeTab)?.status;
    if (!currentStatus) return [];
    return allVendors.filter((vendor) => vendor.status === currentStatus);
  };

  const tabCounts = {
    "Pending Approval": allVendors.filter((v) => v.status === "Pending").length,
    "Active Vendors": allVendors.filter((v) => v.status === "Active").length,
    "Suspended Vendors": allVendors.filter((v) => v.status === "Suspended")
      .length,
  };
  // ✅ END: ADD THIS MISSING LOGIC BACK

  return (
    <div className='flex h-screen bg-stone-50 font-sans'>
      <Sidebar />
      <div className='flex-1 flex flex-col overflow-y-auto'>
        <Header />
        <main className='flex-1 p-6'>
          <div className='max-w-7xl mx-auto'>
            {/* Header */}
            <div className='flex justify-between items-center mb-6'>
              <div>
                <h1 className='text-2xl font-bold text-gray-900'>
                  Vendor Management
                </h1>
                <p className='mt-1 text-sm text-gray-500'>
                  Manage and monitor all vendors on your platform
                </p>
              </div>
              <Button
                variant='primary'
                className='text-sm px-4 py-2'
                onClick={() => setIsModalOpen(true)}
              >
                <Plus size={16} className='mr-2' />
                Add New Vendor
              </Button>
            </div>

            {/* Tabs & Table */}
            <div className='bg-white p-6 rounded-lg border border-gray-200'>
              {/* ✅ UPDATE THE TABS COMPONENT PROPS */}
              <Tabs
                tabs={TABS.map((tab) => ({
                  label: tab.label,
                  count: tabCounts[tab.label as keyof typeof tabCounts],
                }))}
                activeTab={activeTab}
                onTabClick={setActiveTab}
              />
              <VendorTable vendors={getFilteredVendors()} />
            </div>

            {/* Modal */}
            <Modal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              title='Add New Vendor'
            >
              <AddVendorForm onClose={() => setIsModalOpen(false)} />
            </Modal>
          </div>
        </main>
      </div>
    </div>
  );
}


