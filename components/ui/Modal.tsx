import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    // This div is the full-screen overlay.
    // `bg-black` makes it black.
    // `bg-opacity-50` makes it semi-transparent.
    // `flex justify-center items-center` centers the content inside it.
    <div className='fixed inset-0 z-50 flex justify-center items-center  bg-opacity-25 backdrop-blur-xs'>
      {/* This div is the actual modal panel. */}
      {/* `w-full` makes it responsive. */}
      {/* `max-w-3xl` stops it from getting too wide on large screens. */}
      <div className='bg-white rounded-lg shadow-xl  max-w-3xl m-4'>
        {/* Modal Header */}
        <div className='flex justify-between items-center p-5 border-b'>
          <h2 className='text-xl font-semibold text-gray-800'>{title}</h2>
          <button
            onClick={onClose}
            className='text-gray-400 hover:text-gray-600'
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <div className='p-6'>{children}</div>
      </div>
    </div>
  );
};
