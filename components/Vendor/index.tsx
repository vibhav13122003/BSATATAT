import { ComponentType } from "react";

export type VendorStatus = "Pending" | "Active" | "Suspended";

export type VendorType = "Restaurant" | "Physical Goods" | "Kitchen";

export interface Vendor {
  id: string;
  name: string;
  type: VendorType;
  status: VendorStatus;
  commission: number;
 
  deliveryZones: {
    id: string;
    name: string;
    color: string;
  }[];
  icon?: ComponentType<{ className?: string }>;
}
