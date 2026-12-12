"use client"

import { Slot } from "@radix-ui/react-slot"
import * as React from "react"
import { cn } from "@/lib/utils"

type DropdownMenuContextType = {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  panelId: string
  dismiss: () => void
}

const DropdownMenuContext = React.createContext<DropdownMenuContextType | undefined>(undefined)

function useDropdownMenu() {
  const context = React.useContext(DropdownMenuContext)
  if (!context) throw new Error("Dropdown components must be used within a DropdownMenu")
  return context
}

function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)
  const panelId = React.useId()

  const dismiss = () => {
    ref.current?.querySelector<HTMLButtonElement>("[aria-expanded]")?.focus()
    setOpen(false)
  }

  React.useEffect(() => {
    if (!open) return

    const handleClickOutside = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [open])

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen, panelId, dismiss }}>
      <div
        className="relative inline-block text-left"
        ref={ref}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            event.preventDefault()
            dismiss()
          }
        }}
      >
        {children}
      </div>
    </DropdownMenuContext.Provider>
  )
}

const DropdownMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ className, asChild = false, onClick, ...props }, ref) => {
  const { open, setOpen, panelId } = useDropdownMenu()
  const Trigger = asChild ? Slot : "button"

  return (
    <Trigger
      {...props}
      ref={ref}
      type="button"
      className={className}
      aria-expanded={open}
      aria-controls={open ? panelId : undefined}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) setOpen(!open)
      }}
    />
  )
})
DropdownMenuTrigger.displayName = "DropdownMenuTrigger"

function DropdownMenuContent({
  className,
  align,
  sideOffset = 4,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { align?: "start" | "end"; sideOffset?: number }) {
  const { open, panelId } = useDropdownMenu()
  if (!open) return null

  return (
    <div
      {...props}
      id={panelId}
      className={cn(
        "absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
        { "right-0": align === "end", "left-0": align === "start" },
        className,
      )}
      style={{ top: `calc(100% + ${sideOffset}px)` }}
    />
  )
}

function DropdownMenuItem({ className, onClick, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { dismiss } = useDropdownMenu()

  return (
    <button
      {...props}
      type="button"
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      onClick={(event) => {
        onClick?.(event)
        dismiss()
      }}
    />
  )
}

export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }
