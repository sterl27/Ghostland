import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "glass" | "solid";
}

export function Card({ className, variant = "glass", children, ...props }: CardProps) {
  return (
    <div 
      className={cn(
        "relative rounded-3xl overflow-hidden border border-white/10",
        variant === "glass" && "bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 backdrop-blur-xl",
        variant === "solid" && "bg-neutral-900",
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
}
