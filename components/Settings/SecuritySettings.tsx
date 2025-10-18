import React, { useState } from "react";
import { Button, Switch } from "antd";
import { SecurityScanOutlined, LogoutOutlined } from "@ant-design/icons";

const SecuritySettings: React.FC = () => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <div className='bg-white rounded-lg shadow-sm border border-gray-100 p-6'>
      <div className='flex items-center mb-6'>
        <SecurityScanOutlined className='text-[#800000] text-xl mr-3' />
        <h2 className='text-xl font-semibold text-[#2B1810]'>
          Security Settings
        </h2>
      </div>
      <div className='space-y-6'>
        <div className='flex items-center justify-between p-4 border border-gray-200 rounded-lg'>
          <div>
            <h3 className='text-sm font-medium text-[#2B1810]'>
              Two-Factor Authentication
            </h3>
            <p className='text-xs text-gray-500 mt-1'>
              Add an extra layer of security to your account
            </p>
          </div>
          <Switch checked={twoFactorEnabled} onChange={setTwoFactorEnabled} />
        </div>
        <div className='pt-4 border-t border-gray-100'>
          <Button type='primary' danger icon={<LogoutOutlined />}>
            Logout from All Devices
          </Button>
          <p className='text-xs text-gray-500 mt-2'>
            This will sign you out from all active sessions across all devices.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
