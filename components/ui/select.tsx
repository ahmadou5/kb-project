import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  options: SelectOption[]
  value?: string
  onValueChange?: (value: string) => void
  onChange?: React.ChangeEventHandler<HTMLSelectElement>
  className?: string
}

export const Select = React.memo(function Select(props: SelectProps) {
  const {
    options,
    value,
    onValueChange,
    onChange,
    className,
    ...selectProps
  } = props

  const handleChange: React.ChangeEventHandler<HTMLSelectElement> = (e) => {
    onChange?.(e)
    onValueChange?.(e.target.value)
  }

  return (
    <div className="relative w-full">
      <select
        value={value}
        onChange={handleChange}
        className={cn(
          "block w-full appearance-none rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-3 pr-9 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-2xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed",
          className
        )}
        {...selectProps}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
          >
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none size-4 text-slate-500 dark:text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
    </div>
  )
})
Select.displayName = "Select"
