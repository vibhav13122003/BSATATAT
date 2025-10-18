"use client"; // <--- This is the only line that needs to be added.

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import ChartCard from "./ChartCard";

// Mock Data
const ordersData = [
  { name: "Mon", value: 120 },
  { name: "Tue", value: 180 },
  { name: "Wed", value: 150 },
  { name: "Thu", value: 200 },
  { name: "Fri", value: 80 },
  { name: "Sat", value: 100 },
  { name: "Sun", value: 125 },
];
const revenueData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 },
  { name: "Apr", value: 4500 },
  { name: "May", value: 6000 },
  { name: "Jun", value: 5500 },
];
const deliveryData = [
  { name: "Delivery", value: 400 },
  { name: "Pickup", value: 150 },
];
const vendorStatusData = [
  { name: "Active", value: 245 },
  { name: "Pending", value: 32 },
  { name: "Suspended", value: 15 },
];

const COLORS = ["#880808", "#a52a2a"];

export const OrdersOverTimeChart: React.FC = () => (
  <ChartCard title='Orders Over Time'>
    <ResponsiveContainer width='100%' height='100%'>
      <LineChart data={ordersData}>
        <CartesianGrid strokeDasharray='3 3' vertical={false} />
        <XAxis dataKey='name' axisLine={false} tickLine={false} />
        <YAxis axisLine={false} tickLine={false} />
        <Tooltip />
        <Line
          type='monotone'
          dataKey='value'
          stroke='#c0392b'
          strokeWidth={2}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </ChartCard>
);

export const RevenueFromCommissionChart: React.FC = () => (
  <ChartCard title='Revenue from Commission (AED)'>
    <ResponsiveContainer width='100%' height='100%'>
      <BarChart data={revenueData}>
        <CartesianGrid strokeDasharray='3 3' vertical={false} />
        <XAxis dataKey='name' axisLine={false} tickLine={false} />
        <YAxis
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => `${value / 1000}k`}
        />
        <Tooltip />
        <Bar dataKey='value' fill='#880808' radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
);

export const OrdersByDeliveryTypeChart: React.FC = () => (
  <ChartCard title='Orders by Delivery Type'>
    <ResponsiveContainer width='100%' height='100%'>
      <PieChart>
        <Pie
          data={deliveryData}
          dataKey='value'
          nameKey='name'
          cx='50%'
          cy='50%'
          innerRadius={60}
          outerRadius={80}
          fill='#8884d8'
          paddingAngle={5}
        >
          {deliveryData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
);

export const VendorStatusOverviewChart: React.FC = () => (
  <ChartCard title='Vendor Status Overview'>
    <ResponsiveContainer width='100%' height='100%'>
      <BarChart data={vendorStatusData} layout='vertical'>
        <CartesianGrid strokeDasharray='3 3' horizontal={false} />
        <XAxis type='number' hide />
        <YAxis
          type='category'
          dataKey='name'
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Tooltip />
        <Bar
          dataKey='value'
          fill='#a52a2a'
          radius={[0, 4, 4, 0]}
          barSize={20}
        />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
);
