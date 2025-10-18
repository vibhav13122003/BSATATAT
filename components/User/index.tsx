export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Customer" | "Vendor";
  joinedOn: string;
  orders: number;
  status: "Active" | "Suspended";
  avatar: string;
  lastOrderDate?: string;
  lifetimeSpend?: number;
}
