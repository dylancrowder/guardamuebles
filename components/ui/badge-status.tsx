import { cn } from "@/lib/utils"

interface BadgeStatusProps {
  status: string
  variant?: "default" | "success" | "warning" | "destructive" | "info"
  size?: "sm" | "md"
}

const variantStyles = {
  default: "bg-muted text-muted-foreground",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning-foreground",
  destructive: "bg-destructive/15 text-destructive",
  info: "bg-primary/15 text-primary",
}

const sizeStyles = {
  sm: "text-xs px-2 py-0.5",
  md: "text-sm px-2.5 py-1",
}

export function BadgeStatus({ status, variant = "default", size = "sm" }: BadgeStatusProps) {
  return (
    <span className={cn("inline-flex items-center rounded-full font-medium", variantStyles[variant], sizeStyles[size])}>
      {status}
    </span>
  )
}
