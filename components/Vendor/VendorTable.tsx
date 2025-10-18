import { Vendor, VendorStatus } from ".";
import { Edit, ShieldCheck, Trash2, View, Ban } from "lucide-react";
import { Button } from "../ui/Button";
import { clsx } from "clsx";
import Image from "next/image";

interface VendorTableProps {
  vendors: Vendor[];
}

const StatusBadge = ({ status }: { status: VendorStatus }) => {
  // ✅ Added the 'return' keyword
  return (
    <span >
      
    </span>
  );
};
const DeliveryZoneBadge = ({
  zone,
}: {
  zone: { name: string; color: string };
}) => (
  <div
    className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white ${zone.color}`}
    title={zone.name}
  >
    {zone.name.charAt(0).toUpperCase()}
  </div>
);

export const VendorTable = ({ vendors }: VendorTableProps) => {
  return (
    <div className='mt-4 bg-white border border-gray-200 rounded-lg shadow-sm'>
      <div className='overflow-x-auto'>
        <table className='min-w-full divide-y divide-gray-200'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Vendor Name
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Delivery Zones
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Type
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Status
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Commission %
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-gray-200'>
            {vendors.map((vendor) => {
              const TypeIcon = vendor.icon;
              return (
                <tr key={vendor.id} className='hover:bg-gray-50'>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center'>
                      <div className='flex-shrink-0 h-8 w-8'>
                        <Image
                          className='h-8 w-8 rounded-md object-cover'
                          src={"/default-logo.png"}
                          alt={vendor.name}
                          width={32}
                          height={32}
                        />
                      </div>
                      <div className='ml-4'>
                        <div className='text-sm font-medium text-gray-900'>
                          {vendor.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center'>
                      <div className='flex -space-x-2'>
                        {vendor.deliveryZones.slice(0, 3).map((zone) => (
                          <DeliveryZoneBadge key={zone.id} zone={zone} />
                        ))}
                      </div>
                      {vendor.deliveryZones.length > 3 && (
                        <div
                          className='w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white bg-gray-400'
                          title='More zones'
                        >
                          +{vendor.deliveryZones.length - 3}
                        </div>
                      )}
                      <a
                        href='#'
                        className='ml-3 text-xs font-medium text-blue-600 hover:underline'
                      >
                        View All
                      </a>
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                    <div className='flex items-center'>
                      {TypeIcon && (
                        <TypeIcon className='w-4 h-4 mr-2 text-gray-400' />
                      )}
                      {vendor.type}
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <StatusBadge status={vendor.status} />
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                    {vendor.commission}%
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
                    <div className='flex items-center space-x-2'>
                      {vendor.status === "Pending" && (
                        <Button variant='success'>
                          <ShieldCheck size={14} className='mr-1' />
                          Approve
                        </Button>
                      )}
                      {vendor.status === "Active" && (
                        <Button variant='warning'>
                          <Ban size={14} className='mr-1' />
                          Suspend
                        </Button>
                      )}
                      <Button variant='secondary'>
                        <Edit size={14} className='mr-1' />
                        Edit
                      </Button>
                      <Button variant='ghost'>
                        <View size={14} className='mr-1' />
                        View Details
                      </Button>
                      <Button variant='danger'>
                        <Trash2 size={14} className='mr-1' />
                        Remove
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
