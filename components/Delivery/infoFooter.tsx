import React from "react";
import { InfoCircleOutlined } from "@ant-design/icons";

const InfoFooter: React.FC = () => {
  return (
    <div className='mt-6 bg-[#F8F6F2] border border-[#E5E2DA] rounded-lg p-4'>
      <div className='flex items-start gap-3'>
        <InfoCircleOutlined className='text-[#800000] text-lg mt-0.5' />
        <p className='text-sm text-[#2B1810] italic leading-relaxed'>
          <strong>Important MVP Note:</strong> Vendors will define delivery fees
          and minimum order values for each zone in their own dashboard
          settings. Admin only manages the creation and boundaries of delivery
          zones.
        </p>
      </div>
    </div>
  );
};

export default InfoFooter;
