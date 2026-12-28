import * as React from "react"
import { cn } from "@/lib/utils"

export interface SkeletonProps {
  className?: string
}

export const Skeleton = React.memo(function Skeleton(props: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-lg animate-pulse bg-slate-200/80 dark:bg-slate-800/80 h-6 w-6",
        props.className
      )}
    />
  )
})
Skeleton.displayName = "Skeleton"

export const SkeletonText = React.memo(function SkeletonText(props: {
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-4 overflow-hidden rounded-md bg-slate-200/80 dark:bg-slate-800/80 animate-pulse w-full",
        props.className
      )}
    />
  )
})
SkeletonText.displayName = "SkeletonText"
