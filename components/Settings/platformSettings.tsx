import React, { useState } from "react";
import { Select, Switch } from "antd";
import { SettingOutlined } from "@ant-design/icons";

const PlatformSettings: React.FC = () => {
  const [multiLanguageEnabled, setMultiLanguageEnabled] = useState(false);

  return (
    <div className='bg-white rounded-lg shadow-sm border border-gray-100 p-6'>
      <div className='flex items-center mb-6'>
        <SettingOutlined className='text-[#800000] text-xl mr-3' />
        <h2 className='text-xl font-semibold text-[#2B1810]'>
          Platform Settings
        </h2>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        <div>
          <label className='block text-sm font-medium text-[#2B1810] mb-1'>
            Currency
          </label>
          <Select
            defaultValue='USD'
            className='w-full'
            options={[
              { value: "USD", label: "USD - US Dollar" },
              { value: "AED", label: "AED - UAE Dirham" },
            ]}
          />
        </div>
        <div>
          <label className='block text-sm font-medium text-[#2B1810] mb-1'>
            Time Zone
          </label>
          <Select
            defaultValue='UTC'
            className='w-full'
            showSearch
            options={[
              { value: "UTC", label: "UTC - Coordinated Universal Time" },
              { value: "GST", label: "GST - Gulf Standard Time" },
            ]}
          />
        </div>
        <div>
          <label className='block text-sm font-medium text-[#2B1810] mb-1'>
            Multi-Language Support
          </label>
          <div className='flex items-center justify-between p-3 border border-gray-200 rounded-lg h-full'>
            <div>
              <span className='text-sm font-medium text-[#2B1810]'>
                English + Arabic RTL
              </span>
              <p className='text-xs text-gray-500'>
                Enable bilingual interface
              </p>
            </div>
            <Switch
              checked={multiLanguageEnabled}
              onChange={setMultiLanguageEnabled}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformSettings;
