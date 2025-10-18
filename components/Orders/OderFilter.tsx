import { DatePicker, Select, Button } from "antd";
import {
  FilterOutlined,
  CalendarOutlined,
  DownOutlined,
} from "@ant-design/icons";

const { RangePicker } = DatePicker;
const { Option } = Select;

export const OrderFilters = () => {
  return (
    <div className='bg-white rounded-lg shadow-sm p-6 mb-6'>
      <div className='flex items-center mb-4'>
        <FilterOutlined className='mr-2 text-[#800000]' />
        <span className='font-semibold text-[#2B1810]'>Filters</span>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        <div className='lg:col-span-2'>
          <label className='block text-sm font-medium mb-1 text-[#2B1810]'>
            Date Range
          </label>
          <RangePicker
            className='w-full'
            suffixIcon={<CalendarOutlined className='text-[#2B1810]' />}
          />
        </div>
        <div>
          <label className='block text-sm font-medium mb-1 text-[#2B1810]'>
            Vendor
          </label>
          <Select
            placeholder='Select vendor'
            className='w-full'
            suffixIcon={<DownOutlined className='text-[#2B1810]' />}
          >
            <Option value='all'>All Vendors</Option>
          </Select>
        </div>
        <div>
          <label className='block text-sm font-medium mb-1 text-[#2B1810]'>
            Order Status
          </label>
          <Select
            placeholder='Select status'
            className='w-full'
            suffixIcon={<DownOutlined className='text-[#2B1810]' />}
          >
            <Option value='all'>All Status</Option>
          </Select>
        </div>
      </div>
      <div className='flex justify-end space-x-2 mt-4'>
        <Button>Reset</Button>
        {/* Using inline style for antd component as it's more direct */}
        <Button
          type='primary'
          style={{ backgroundColor: "#800000", borderColor: "#800000" }}
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );
};
