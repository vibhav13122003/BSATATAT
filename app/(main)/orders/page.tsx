"use client";
import { useState } from "react";
import { Order } from "@/components/Orders";
import Sidebar from "@/components/layout/SideBar";
import Header from "@/components/layout/Header";
import { OrderFilters } from "@/components/Orders/OderFilter";
import { OrdersTable } from "@/components/Orders/OrderTable";
import { OrderDetailsModal } from "@/components/Orders/OrderDetailModals";

// Paste the full `allOrders` mock data array here
// ... imports

// New Mock Data
// Corrected Mock Data
const allOrders: Order[] = [
  {
    id: "ORD-001",
    vendorName: "Spice Garden Restaurant",
    customerName: "Ahmed Al-Rashid",
    orderType: "ASAP",
    deliveryType: "Own",
    status: "Out for Delivery",
    total: 85.50,
    currency: 'AED',
    items: [
      { product: 'Chicken Biryani', quantity: 2, price: 25.00, subtotal: 50.00 },
      { product: 'Butter Naan', quantity: 3, price: 5.00, subtotal: 15.00 },
    ],
    customerInfo: { phone: "+971 50 123 4567", address: "Al Barsha 1, Dubai", email: "ahmed.rashid@email.com" },
    vendorInfo: { name: 'Spice Garden Restaurant', type: 'Restaurant', contact: '+971 4 123 4567' },
    deliveryInfo: { type: 'Own', orderType: 'ASAP', expected: '30-45 minutes' },
    timeline: [
      { status: "Order Placed", time: "10:30 AM", description: "Customer placed order" },
      { status: "Accepted", time: "10:32 AM", description: "Vendor accepted order" },
      { status: "Preparing", time: "10:35 AM", description: "Order is being prepared" },
      { status: "Out for Delivery", time: "11:15 AM", description: "Driver picked up order" },
    ],
  },
  { 
    id: "ORD-002", 
    vendorName: "Mediterranean Delights", 
    customerName: "Sarah Johnson", 
    orderType: "Scheduled", 
    deliveryType: "Courier", 
    status: "Delivered", 
    total: 125.75, 
    currency: 'AED',
    // ✅ FIX: Added placeholder data
    items: [{ product: 'Mixed Grill Platter', quantity: 1, price: 90.00, subtotal: 90.00 }],
    customerInfo: { phone: "+971 55 987 6543", address: "Downtown Dubai", email: "sarah.j@email.com" },
    vendorInfo: { name: 'Mediterranean Delights', type: 'Restaurant', contact: '+971 4 234 5678' },
    deliveryInfo: { type: 'Courier', orderType: 'Scheduled', expected: 'Today at 7:00 PM' },
    timeline: [{ status: "Delivered", time: "01:15 PM", description: "Order delivered" }],
  },
  { 
    id: "ORD-003", 
    vendorName: "Asian Fusion Kitchen", 
    customerName: "Mohammed Hassan", 
    orderType: "ASAP", 
    deliveryType: "Own", 
    status: "Pending", 
    total: 67.25, 
    currency: 'AED',
    // ✅ FIX: Added placeholder data
    items: [{ product: 'Pad Thai', quantity: 1, price: 45.00, subtotal: 45.00 }],
    customerInfo: { phone: "+971 52 456 7890", address: "Jumeirah Beach Residence", email: "mo.hassan@email.com" },
    vendorInfo: { name: 'Asian Fusion Kitchen', type: 'Restaurant', contact: '+971 4 345 6789' },
    deliveryInfo: { type: 'Own', orderType: 'ASAP', expected: '45-60 minutes' },
    timeline: [{ status: "Pending", time: "12:05 PM", description: "Awaiting vendor acceptance" }],
  },
  // ... (you can similarly fill out ORD-004 and ORD-005)
];


export default function OrdersOverviewPage() {
  const [orders, setOrders] = useState<Order[]>(allOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showOrderDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsModalVisible(true);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setSelectedOrder(null);
  };

  return (
    // Use direct color value for the background
    <div className='flex h-screen bg-[#F5F2EA] font-sans'>
      <Sidebar />
      <div className='flex-1 flex flex-col overflow-y-auto'>
        <Header />
        <main className='flex-1 p-6'>
          <div className='max-w-7xl mx-auto'>
            <div className='mb-6'>
              {/* Use direct color value for text */}
              <h1 className='text-3xl font-bold mb-1 text-[#2B1810]'>
                Orders Overview
              </h1>
              <p className='text-gray-600'>
                Manage and track all orders across your platform
              </p>
            </div>
            <OrderFilters />
            <OrdersTable orders={orders} onViewDetails={showOrderDetails} />
          </div>
        </main>
      </div>
      <OrderDetailsModal
        order={selectedOrder}
        isOpen={isModalVisible}
        onClose={handleModalClose}
      />
    </div>
  );
}
