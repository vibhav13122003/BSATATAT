import { ComponentProps } from "react";

interface InputProps extends ComponentProps<"input"> {
  label: string;
}

export const Input = ({ label, id, ...props }: InputProps) => (
  <div>
    <label
      htmlFor={id}
      className='block text-sm font-medium text-gray-700 mb-1'
    >
      {label}
      {props.required && <span className='text-red-500'>*</span>}
    </label>
    <input
      id={id}
      className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500'
      {...props}
    />
  </div>
);
