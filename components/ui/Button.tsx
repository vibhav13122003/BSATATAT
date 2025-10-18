import { ComponentProps } from "react";
import { clsx } from "clsx";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "success"
  | "warning"
  | "ghost";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
}

export const Button = ({
  className,
  variant = "primary",
  ...props
}: ButtonProps) => {
  const baseClasses =
    "inline-flex items-center justify-center px-3 py-1.5 rounded-md font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors";

  const variantClasses = {
    primary: "bg-red-700 text-white hover:bg-red-800 focus:ring-red-500",
    secondary:
      "bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300",
    danger: "bg-red-50 border border-red-200 text-red-600 hover:bg-red-100",
    success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
    warning:
      "bg-yellow-500 text-white hover:bg-yellow-600 focus:ring-yellow-400",
    ghost: "text-blue-600 hover:bg-blue-50",
  };

  return (
    <button
      className={clsx(baseClasses, variantClasses[variant], className)}
      {...props}
    />
  );
};
