"use client";

import { UploadCloud, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

export const AddVendorForm = ({ onClose }: { onClose: () => void }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      {/* Changed gap-6 to gap-4 */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {/* Column 1 */}
        <div>
          <Input label='Business Name' id='businessName' type='text' required />
          {/* Changed mt-4 to mt-3 */}
          <div className='mt-3'>
            <label
              htmlFor='vendorType'
              className='block text-sm font-medium text-gray-700 mb-1'
            >
              Vendor Type <span className='text-red-500'>*</span>
            </label>
            <select
              id='vendorType'
              className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500'
            >
              <option>Restaurant</option>
              <option>Grocery</option>
              <option>Other</option>
            </select>
          </div>
          {/* Changed mt-4 to mt-3 */}
          <div className='mt-3'>
            <Input
              label='Contact Person Name'
              id='contactPerson'
              type='text'
              required
            />
          </div>
          {/* Changed mt-4 to mt-3 */}
          <div className='mt-3 relative'>
            <Input
              label='Set Password'
              id='password'
              type={showPassword ? "text" : "password"}
              required
            />
            <button
              type='button'
              onClick={() => setShowPassword(!showPassword)}
              className='absolute right-3 top-[34px] text-gray-500'
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Column 2 */}
        <div>
          <Input
            label='Initial Commission %'
            id='commission'
            type='number'
            defaultValue='15'
            required
          />
          {/* Changed mt-4 to mt-3 */}
          <div className='mt-3'>
            <Input label='Email' id='email' type='email' required />
          </div>
          {/* Changed mt-4 to mt-3 */}
          <div className='mt-3'>
            <Input label='Phone' id='phone' type='tel' required />
          </div>
        </div>

        {/* Full Width */}
        <div className='md:col-span-2'>
          <label
            htmlFor='businessAddress'
            className='block text-sm font-medium text-gray-700 mb-1'
          >
            Business Address <span className='text-red-500'>*</span>
          </label>
          {/* Changed rows from 3 to 2 */}
          <textarea
            id='businessAddress'
            rows={2}
            className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500'
          ></textarea>
        </div>

        <div className='md:col-span-2'>
          <p className='block text-sm font-medium text-gray-700 mb-1'>
            Upload Documents <span className='text-red-500'>*</span>
          </p>
          {/* Reduced vertical padding (pt-5 pb-6) to (pt-3 pb-4) */}
          <div className='mt-1 flex justify-center px-6 pt-3 pb-4 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-red-500'>
            <div className='space-y-1 text-center'>
              <UploadCloud className='mx-auto h-10 w-10 text-gray-400' />
              <div className='flex text-sm text-gray-600'>
                <label
                  htmlFor='file-upload'
                  className='relative cursor-pointer bg-white rounded-md font-medium text-red-600 hover:text-red-500 focus-within:outline-none'
                >
                  <span>Upload</span>
                  <input
                    id='file-upload'
                    name='file-upload'
                    type='file'
                    className='sr-only'
                    multiple
                  />
                </label>
              </div>
              <p className='text-xs text-gray-500'>
                Upload business license and ID documents (PDF, JPG, PNG)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Changed mt-8 to mt-6 */}
      <div className='mt-6 flex justify-end space-x-3'>
        <Button variant='secondary' onClick={onClose}>
          Cancel
        </Button>
        <Button variant='secondary'>Save as Pending</Button>
        <Button variant='primary' type='submit'>
          Continue to Assign Zones
        </Button>
      </div>
    </form>
  );
};
