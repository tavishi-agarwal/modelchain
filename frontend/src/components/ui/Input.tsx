import * as React from "react"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        className={`flex w-full rounded-lg border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm text-white placeholder-zinc-500 transition-all duration-200 file:border-0 file:bg-transparent file:text-sm file:font-medium focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"
