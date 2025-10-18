"use client";

import { Order, OrderStatus } from ".";
import { Modal, Badge, Button } from "antd";

// Props interface for this component
interface OrderDetailsModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

// Helper function to determine badge color based on status
const getStatusColor = (status: OrderStatus) => {
  switch (status) {
    case "Pending":
      return "orange";
    case "Accepted":
      return "blue";
    case "Out for Delivery":
      return "purple";
    case "Delivered":
      return "green";
    case "Cancelled":
      return "red";
    default:
      return "default";
  }
};

export const OrderDetailsModal = ({
  order,
  isOpen,
  onClose,
}: OrderDetailsModalProps) => {
  // If no order is selected, don't render anything
  if (!order) {
    return null;
  }

  return (
    <Modal
      title={
        <div className='flex items-center space-x-4'>
          <span className='text-[#2B1810]'>Order #{order.id}</span>
          <Badge color={getStatusColor(order.status)} text={order.status} />
        </div>
      }
      open={isOpen}
      onCancel={onClose}
      footer={[
        <Button key='close' onClick={onClose}>
          Close
        </Button>,
      ]}
      width={800}
      className='order-details-modal'
    >
      <div className='space-y-6'>
        {/* Customer & Vendor Info Section */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* Customer Information Card */}
          <div className='bg-gray-50 rounded-lg p-4'>
            <h3 className='text-md font-semibold mb-3 text-[#2B1810]'>
              Customer Information
            </h3>
            <div className='space-y-2 text-sm'>
              <div>
                <span className='font-medium text-[#2B1810]'>Name: </span>
                <span className='text-gray-700'>{order.customerName}</span>
              </div>
              <div>
                <span className='font-medium text-[#2B1810]'>Phone: </span>
                <span className='text-gray-700'>
                  {order.customerInfo.phone}
                </span>
              </div>
              <div>
                <span className='font-medium text-[#2B1810]'>Email: </span>
                <span className='text-gray-700'>
                  {order.customerInfo.email}
                </span>
              </div>
              <div>
                <span className='font-medium text-[#2B1810]'>Address: </span>
                <span className='text-gray-700'>
                  {order.customerInfo.address}
                </span>
              </div>
            </div>
          </div>
          {/* Vendor Information Card */}
          <div className='bg-gray-50 rounded-lg p-4'>
            <h3 className='text-md font-semibold mb-3 text-[#2B1810]'>
              Vendor Information
            </h3>
            <div className='space-y-2 text-sm'>
              <div>
                <span className='font-medium text-[#2B1810]'>Name: </span>
                <span className='text-gray-700'>{order.vendorName}</span>
              </div>
              <div>
                <span className='font-medium text-[#2B1810]'>Contact: </span>
                <span className='text-gray-700'>+971 4 123 4567</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Delivery Info */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='bg-gray-50 rounded-lg p-4'>
            <h3 className='text-md font-semibold mb-3 text-[#2B1810]'>
              Payment Information
            </h3>
            <div className='space-y-2 text-sm'>
              <div className='flex justify-between'>
                <span className='font-medium text-[#2B1810]'>Subtotal:</span>
                <span className='text-gray-700'>
                  AED {order.total.toFixed(2)}
                </span>
              </div>
              <div className='flex justify-between'>
                <span className='font-medium text-[#2B1810]'>
                  Commission (15%):
                </span>
                <span className='text-gray-700'>
                  AED {(order.total * 0.15).toFixed(2)}
                </span>
              </div>
              <div className='flex justify-between pt-2 border-t'>
                <span className='font-medium text-[#2B1810]'>
                  Vendor Payout:
                </span>
                <span className='font-semibold text-[#800000]'>
                  AED {(order.total * 0.85).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
          <div className='bg-gray-50 rounded-lg p-4'>
            <h3 className='text-md font-semibold mb-3 text-[#2B1810]'>
              Delivery Information
            </h3>
            <div className='space-y-2 text-sm'>
              <div>
                <span className='font-medium text-[#2B1810]'>
                  Delivery Type:{" "}
                </span>
                <span className='text-gray-700'>{order.deliveryType}</span>
              </div>
              <div>
                <span className='font-medium text-[#2B1810]'>Order Type: </span>
                <span className='text-gray-700'>{order.orderType}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Timeline */}
        <div>
          <h3 className='text-md font-semibold mb-3 text-[#2B1810]'>
            Order Timeline
          </h3>
          <div className='border-l-2 border-gray-200 ml-1.5'>
            {order.timeline.map((item, index) => (
              <div key={index} className='flex items-start gap-4 mb-4'>
                <div className='-ml-[7px] mt-1 flex-shrink-0'>
                  <div
                    className={`w-3 h-3 rounded-full ${
                      index === order.timeline.length - 1
                        ? "bg-[#800000]"
                        : "bg-gray-400"
                    }`}
                  ></div>
                </div>
                <div className='flex-1 -mt-1'>
                  <div className='flex items-center justify-between'>
                    <h4 className='font-medium text-[#2B1810]'>
                      {item.status}
                    </h4>
                    <span className='text-sm text-gray-500'>{item.time}</span>
                  </div>
                  <p className='text-sm text-gray-600 mt-1'>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
