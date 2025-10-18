"use client";

import React from "react";
import Sidebar from "@/components/layout/SideBar"; // Adjust path as needed
import Header from "@/components/layout/Header"; // Adjust path as needed
import ProfileSettings from "@/components/Settings/profileSettings";
import PlatformSettings from "@/components/Settings/platformSettings";
import SecuritySettings from "@/components/Settings/SecuritySettings";

const SettingsPage: React.FC = () => {
  return (
    <div className='flex h-screen bg-[#F5F2EA] font-sans'>
      <Sidebar />
      <div className='flex-1 flex flex-col overflow-y-auto'>
        <Header />
        <main className='flex-1 p-6 md:p-8'>
          <div className='max-w-7xl mx-auto'>
            {/* Page Header */}
            <div className='mb-8'>
              <h1 className='text-3xl font-bold text-[#2B1810] mb-2'>
                Settings
              </h1>
              <p className='text-gray-600'>
                Manage your account preferences and platform configuration.
              </p>
            </div>

            {/* Settings Sections */}
            <div className='space-y-6'>
              <ProfileSettings />
              <PlatformSettings />
              <SecuritySettings />
            </div>
          </div>
        </main>
      </div>
      <style jsx global>{`
        .ant-switch-checked {
          background-color: #800000 !important;
        }
      `}</style>
    </div>
  );
};

export default SettingsPage;
