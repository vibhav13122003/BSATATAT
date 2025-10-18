// Add this interface to your types file
export interface Vendor {
  key: string;
  vendorName: string;
  vendorType: string;
  currentCommission: number;
  status: "Active" | "Inactive" | "Pending";
  isEditing?: boolean;
  tempCommission?: number;
}
