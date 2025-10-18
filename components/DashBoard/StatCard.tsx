import React from "react";

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  details: string;
  detailColor?: string; // e.g., 'text-green-500' or 'text-red-500'
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  title,
  value,
  details,
  detailColor = "text-gray-500",
}) => {
  return (
    <div className='bg-white p-6 rounded-xl shadow-md flex items-center space-x-4'>
      <div className='bg-gray-100 p-3 rounded-lg'>{icon}</div>
      <div>
        <p className='text-sm text-gray-500'>{title}</p>
        <p className='text-2xl font-bold text-gray-800'>{value}</p>
        <p className={`text-xs ${detailColor}`}>{details}</p>
      </div>
    </div>
  );
};

export default StatCard;
