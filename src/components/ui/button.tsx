import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonStyles = cva('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8b8ff] disabled:pointer-events-none disabled:opacity-50', {
  variants: {
    variant: {
      default: 'bg-[#4e6ee7] text-white hover:bg-[#405fda]',
      outline: 'border border-[#dfe5ed] bg-white text-[#59667b] hover:bg-[#f8f9fb]',
      ghost: 'text-[#737f92] hover:bg-[#f1f4f9] hover:text-[#3d4b63]',
      secondary: 'bg-[#eef1f7] text-[#4e5b70] hover:bg-[#e5eaf3]',
    },
    size: { default: 'h-9 px-3', sm: 'h-8 rounded-md px-2.5', icon: 'h-8 w-8' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
})

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonStyles> {
  asChild?: boolean
}

export const ShadButton = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Component = asChild ? Slot : 'button'
  return <Component ref={ref} className={cn(buttonStyles({ variant, size }), className)} {...props} />
})
ShadButton.displayName = 'ShadButton'
