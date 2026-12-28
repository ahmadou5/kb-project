import * as React from "react"
import { cn } from "@/lib/utils"

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
}

export const Card = React.memo(function Card(props: CardProps) {
  const { className, children, ...rest } = props

  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs dark:shadow-none",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  )
})
Card.displayName = "Card"
