import { forwardRef } from "react";

const Input = forwardRef(({ type = "text", className = "", ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={`w-full bg-n-7 border border-n-6 rounded-xl px-4 py-3 text-n-1 focus:outline-none focus:ring-2 focus:ring-color-1/50 focus:border-transparent transition-all ${className}`}
      {...props}
    />
  );
});

Input.displayName = "Input";

export default Input;
