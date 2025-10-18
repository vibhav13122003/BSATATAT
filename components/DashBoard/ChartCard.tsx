import React from "react";

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children }) => {
  return (
    <div className='bg-white p-6 rounded-xl shadow-md'>
      <h3 className='font-bold text-gray-800 text-lg mb-4'>{title}</h3>
      <div className='h-64'>{children}</div>
    </div>
  );
};

export default ChartCard;
