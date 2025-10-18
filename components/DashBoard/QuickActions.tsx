import React from "react";
import { FaStore, FaListAlt, FaMapMarkerAlt } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";

const actionButtons = [
  { icon: <FaStore className='text-3xl' />, label: "Manage Vendors" },
  { icon: <FaListAlt className='text-3xl' />, label: "View Orders" },
  { icon: <FaMapMarkerAlt className='text-3xl' />, label: "Delivery Zones" },
  { icon: <IoMdSettings className='text-3xl' />, label: "Commission Settings" },
];

const QuickActions: React.FC = () => {
  return (
    <div className='bg-white p-6 rounded-xl shadow-md'>
      <h3 className='font-bold text-gray-800 text-lg mb-4'>Quick Actions</h3>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
        {actionButtons.map((action, index) => (
          <button
            key={index}
            className='bg-[#3a2d27] text-white p-4 rounded-lg flex flex-col items-center justify-center space-y-2 hover:bg-[#4f413b] transition-colors'
          >
            {action.icon}
            <span className='text-sm font-medium text-center'>
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
