import { Order, OrderStatus } from ".";
import { EyeOutlined } from "@ant-design/icons";
import { clsx } from "clsx";

interface OrdersTableProps {
  orders: Order[];
  onViewDetails: (order: Order) => void;
}

// ✅ FIX: Use Record<OrderStatus, string> to correctly type this object
const colorClassMap: Record<OrderStatus, string> = {
  "Out for Delivery": "bg-orange-500",
  Delivered: "bg-green-500",
  Pending: "bg-purple-500",
  Accepted: "bg-blue-500",
  Cancelled: "bg-red-500",
};

const StatusTag = ({ text, status }: { text: string; status: OrderStatus }) => {
  const colorClass = colorClassMap[status]; // This will now work without an error

  return (
    <div className='flex items-center'>
      <div className={clsx("w-2 h-2 rounded-full mr-2", colorClass)}></div>
      <span className='text-gray-700'>{text}</span>
    </div>
  );
};

export const OrdersTable = ({ orders, onViewDetails }: OrdersTableProps) => {
  // ... the rest of your component remains the same
  return (
    <div className='mt-6 bg-white p-6 rounded-lg border border-gray-200'>
      <h3 className='text-md font-semibold text-gray-800'>Recent Orders</h3>
      <p className='text-sm text-gray-500'>Total: {orders.length} orders</p>

      <div className='mt-4 overflow-x-auto'>
        <table className='min-w-full'>
          <thead className='bg-gray-50'>
            {/* Table Headers */}
            <tr>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Order ID
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Vendor Name
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Customer Name
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Order Type
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Delivery Type
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Status
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Total AED
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-gray-200'>
            {orders.map((order) => (
              <tr key={order.id} className='hover:bg-gray-50'>
                <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>
                  {order.id}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-600'>
                  {order.vendorName}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-600'>
                  {order.customerName}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm'>
                  <span className='bg-orange-100 text-orange-800 px-2 py-1 rounded-md'>
                    {order.orderType}
                  </span>
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm'>
                  <span className='bg-green-100 text-green-800 px-2 py-1 rounded-md'>
                    {order.deliveryType}
                  </span>
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm'>
                  <StatusTag text={order.status} status={order.status} />
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm'>
                  <span className='bg-blue-100 text-blue-800 font-semibold px-2 py-1 rounded-md'>
                    {order.total.toFixed(2)}
                  </span>
                </td>
                <td className='px-6 py-4 whitespace-nowrap'>
                  <button
                    onClick={() => onViewDetails(order)}
                    className='flex items-center text-sm text-red-600 hover:underline'
                  >
                    <EyeOutlined className='mr-1' />
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
