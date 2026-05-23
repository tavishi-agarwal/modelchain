import * as React from "react"

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
  glowColor?: 'teal' | 'indigo' | 'purple' | 'none';
}

export function GlassCard({ 
  children, 
  className = "", 
  hoverable = true, 
  glowColor = 'none',
  ...props 
}: GlassCardProps) {
  
  const glowStyles = {
    none: "",
    teal: "relative before:absolute before:-inset-px before:rounded-xl before:bg-gradient-to-r before:from-teal-500/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 before:z-0",
    indigo: "relative before:absolute before:-inset-px before:rounded-xl before:bg-gradient-to-r before:from-indigo-500/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 before:z-0",
    purple: "relative before:absolute before:-inset-px before:rounded-xl before:bg-gradient-to-r before:from-purple-500/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 before:z-0"
  }

  return (
    <div
      className={`glass-panel rounded-xl p-5 overflow-hidden ${
        hoverable ? "glass-panel-hover hover:-translate-y-0.5 active:scale-[0.99]" : ""
      } ${glowStyles[glowColor]} ${className}`}
      {...props}
    >
      {/* Absolute positioning container to raise children above glow borders */}
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </div>
  )
}
