import React from "react";

const activityData = [
  {
    color: "bg-green-500",
    text: "Vendor Al Reef Restaurant approved",
    time: "2 minutes ago",
  },
  {
    color: "bg-blue-500",
    text: "Commission updated for Dubai Marina Cafe",
    time: "15 minutes ago",
  },
  {
    color: "bg-red-500",
    text: "Order #ORD-2024-1234 cancelled",
    time: "1 hour ago",
  },
  {
    color: "bg-yellow-500",
    text: "New delivery zone added: Jumeirah",
    time: "2 hours ago",
  },
  {
    color: "bg-purple-500",
    text: "System maintenance completed",
    time: "3 hours ago",
  },
];

const RecentActivity: React.FC = () => {
  return (
    <div className='bg-white p-6 rounded-xl shadow-md'>
      <h3 className='font-bold text-gray-800 text-lg'>Recent Activity</h3>
      <ul className='mt-4 space-y-4'>
        {activityData.map((item, index) => (
          <li key={index} className='flex items-start space-x-3'>
            <div
              className={`w-2.5 h-2.5 ${item.color} rounded-full mt-1.5`}
            ></div>
            <div>
              <p className='text-sm text-gray-700'>{item.text}</p>
              <p className='text-xs text-gray-400'>{item.time}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className='mt-6 text-center'>
        <a
          href='#'
          className='text-sm font-medium text-gray-600 hover:text-gray-800'
        >
          View All Activities
        </a>
      </div>
    </div>
  );
};

export default RecentActivity;
