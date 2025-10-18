import React from "react";
import StatCard from "@/components/DashBoard/StatCard";
import RecentActivity from "@/components/DashBoard/RecentActivity";
import QuickActions from "@/components/DashBoard/QuickActions";
// --- FIX IS HERE ---
import {
  OrdersOverTimeChart, // Added this missing import
  RevenueFromCommissionChart,
  OrdersByDeliveryTypeChart, // Removed the duplicate
  VendorStatusOverviewChart,
} from "@/components/DashBoard/DashBoardCharts";

// Icons
import {
  FaStore,
  FaShoppingCart,
  FaDollarSign,
  FaTimesCircle,
} from "react-icons/fa";

const Dashboard: React.FC = () => {
  return (
    <div className='p-8 bg-[#fdfbf7] min-h-full'>
      {/* Header */}
      <div>
        <h1 className='text-3xl font-bold text-gray-800'>Dashboard Overview</h1>
        <p className='text-gray-500 mt-1'>
          Welcome back! Here is what is happening with BASTAT today.
        </p>
      </div>

      {/* Main Grid Layout (This part was already correct) */}
      <div className='grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6'>
        {/* Stat Cards */}
        <StatCard
          icon={<FaStore className='text-xl text-yellow-600' />}
          title='Total Vendors'
          value='245'
          details='32 Pending'
        />
        <StatCard
          icon={<FaShoppingCart className='text-xl text-green-600' />}
          title='Orders Today'
          value='127'
          details='+12% from yesterday'
          detailColor='text-green-500'
        />
        <StatCard
          icon={<FaDollarSign className='text-xl text-blue-600' />}
          title='Total Revenue'
          value='AED 4,330'
          details='Commission Earned'
        />
        <StatCard
          icon={<FaTimesCircle className='text-xl text-red-600' />}
          title='Cancelled Orders'
          value='8'
          details='-2% from yesterday'
          detailColor='text-red-500'
        />

        {/* Recent Activity */}
        <div className='lg:col-span-1 lg:row-span-2'>
          <RecentActivity />
        </div>

        {/* Charts */}
        <div className='lg:col-span-2'>
          <OrdersOverTimeChart />
        </div>

        <div className='lg:col-span-1'>
          <RevenueFromCommissionChart />
        </div>

        <div className='lg:col-span-2'>
          <OrdersByDeliveryTypeChart />
        </div>

        <div className='lg:col-span-1'>
          <VendorStatusOverviewChart />
        </div>

        {/* Quick Actions */}
        <div className='lg:col-span-4'>
          <QuickActions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
