import * as React from "react"
import { cn } from "../lib/utils"

const Input = React.forwardRef((props, ref) => {
  const { className, type, ...rest } = props

  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        // Added 'border' and 'border-gray-200' to the base classes
        "flex h-10 w-full rounded-md border border-gray-200 bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...rest}
    />
  )
})

Input.displayName = "Input"

export { Input }