export type OrderStatus =
  | "Pending"
  | "Accepted"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

// ✅ ADD THESE MISSING TYPE DEFINITIONS
export type DeliveryType = "Own" | "Courier";
export type OrderType = "ASAP" | "Scheduled";

/**
 * Represents a single order object.
 */
export interface Order {
  id: string;
  vendorName: string;
  customerName: string;
  orderType: OrderType; // Now defined
  deliveryType: DeliveryType; // Now defined
  status: OrderStatus;
  total: number;
  currency: string;
  items: Array<{
    product: string;
    quantity: number;
    price: number;
    subtotal: number;
  }>;
  customerInfo: {
    phone: string;
    address: string;
    email: string;
  };
  vendorInfo: {
    name: string;
    type: string;
    contact: string;
  };
  deliveryInfo: {
    type: DeliveryType; // Now defined
    orderType: OrderType; // Now defined
    expected: string;
  };
  timeline: Array<{
    status: string;
    time: string;
    description: string;
  }>;
}
