import React, { useState } from "react";
import { Button, Input, Avatar } from "antd";
import {
  UserOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";

const ProfileSettings: React.FC = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div className='bg-white rounded-lg shadow-sm border border-gray-100 p-6'>
      <div className='flex items-center mb-6'>
        <UserOutlined className='text-[#800000] text-xl mr-3' />
        <h2 className='text-xl font-semibold text-[#2B1810]'>
          Profile Information
        </h2>
      </div>

      {/* Profile Photo Section */}
      <div className='flex items-start mb-6 pb-6 border-b border-gray-100'>
        <div className='flex flex-col items-center mr-6'>
          {" "}
          {/* Adjusted for column layout */}
          <Avatar
            size={100}
            src='https://readdy.ai/api/search-image?query=professional%20business%20person%20avatar%20portrait%20with%20clean%20background%20modern%20corporate%20headshot%20style%20professional%20attire&width=200&height=200&seq=profile002&orientation=squarish'
            className='border-2 border-gray-200 mb-2' // Added margin-bottom
          />
          <Button
            type='default' // Changed to default type
            size='small'
            className='bg-red-500 !text-[#2B1810] !border-[#E5E2DA] hover:!border-[#800000] hover:!text-[#800000]' // Tailwind for text and border
          >
            Change
          </Button>
        </div>
        <div className='ml-6'>
          <h3 className='text-sm font-medium text-[#2B1810] mb-1'>
            Profile Photo
          </h3>
          <p className='text-xs text-gray-500'>
            Upload a professional profile picture. <br />
            Recommended: 200x200px or larger.
          </p>
        </div>
      </div>

      {/* Name and Email */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <div>
          <label className='block text-sm font-medium text-[#2B1810] mb-1'>
            Full Name
          </label>
          <Input defaultValue='John Anderson' />
        </div>
        <div>
          <label className='block text-sm font-medium text-[#2B1810] mb-1'>
            Email Address
          </label>
          <Input defaultValue='john.anderson@company.com' type='email' />
        </div>
      </div>

      {/* Change Password Section */}
      <div className='mt-6 pt-6 border-t border-gray-100'>
        <h3 className='text-lg font-medium text-[#2B1810] mb-4'>
          Change Password
        </h3>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <div>
            <label className='block text-sm font-medium text-[#2B1810] mb-1'>
              Current Password
            </label>
            <Input.Password
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder='Enter current password'
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </div>
          <div>
            <label className='block text-sm font-medium text-[#2B1810] mb-1'>
              New Password
            </label>
            <Input.Password
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder='Enter new password'
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </div>
          <div>
            <label className='block text-sm font-medium text-[#2B1810] mb-1'>
              Confirm Password
            </label>
            <Input.Password
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder='Confirm new password'
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </div>
        </div>
        <Button
          type='primary'
          className='mt-4 bg-[#800000] hover:bg-[#600000] border-0'
        >
          Update Password
        </Button>
      </div>
    </div>
  );
};

export default ProfileSettings;
