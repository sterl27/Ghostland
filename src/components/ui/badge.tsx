import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "purple" | "green";
}

export function Badge({ children, className, variant = "purple" }: BadgeProps) {
  const variants = {
    purple: "bg-[rgba(152,16,250,0.2)] border-[rgba(173,70,255,0.3)] text-[#dab2ff] shadow-[0px_0px_15px_0px_rgba(168,85,247,0.3)]",
    green: "bg-transparent border-none text-[#05df72]" // The green one in design is text-only with icon
  };

  return (
    <div className={cn(
      "flex items-center justify-center px-4 py-1.5 rounded-full border text-xs font-bold tracking-widest uppercase backdrop-blur-sm",
      variants[variant],
      className
    )}>
      {children}
    </div>
  );
}
