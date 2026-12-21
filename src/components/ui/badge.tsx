"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "accent"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
        {
          "bg-primary text-on-primary hover:bg-primary/80": variant === "default",
          "bg-secondary text-on-secondary hover:bg-secondary/80": variant === "secondary",
          "bg-destructive text-on-destructive hover:bg-destructive/80": variant === "destructive",
          "border-2 border-border bg-background hover:bg-muted": variant === "outline",
          "bg-accent text-on-accent hover:bg-accent/80": variant === "accent",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }