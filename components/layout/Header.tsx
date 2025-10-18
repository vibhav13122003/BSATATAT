"use client";

import React from "react";
import { FaSearch, FaBell, FaUserCircle, FaChevronDown } from "react-icons/fa";

const Header: React.FC = () => {
  return (
    <header className='flex justify-between items-center p-4 px-8 bg-white border-b border-gray-200'>
      {/* Search Bar */}
      <div className='relative flex items-center'>
        <FaSearch className='absolute left-3 text-gray-400' />
        <input
          type='text'
          placeholder='Search vendors, orders...'
          className='w-80 py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
      </div>

      {/* Header Actions */}
      <div className='flex items-center space-x-6'>
        <div className='relative cursor-pointer'>
          <FaBell className='text-2xl text-gray-600' />
          <span className='absolute -top-1 -right-2 bg-[#d9534f] text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full'>
            9
          </span>
        </div>
        <div className='flex items-center space-x-2 cursor-pointer'>
          <FaUserCircle className='text-4xl text-[#c0392b]' />
          <span className='font-medium text-gray-700'>Admin User</span>
          <FaChevronDown className='text-gray-500' />
        </div>
      </div>
    </header>
  );
};

export default Header;
