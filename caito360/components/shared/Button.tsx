import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger' | 'outline'
  size?: 'sm' | 'md'
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center gap-2 font-medium transition-colors rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm' }
  const variants = {
    primary: 'bg-[#14B8C8] hover:bg-[#109CAA] text-white',
    ghost: 'text-[#8a96a8] hover:text-[#061F4A] hover:bg-[#eaf0f5]',
    danger: 'bg-[#EF4444] hover:bg-[#DC2626] text-white',
    outline: 'border border-[#eaf0f5] text-[#061F4A] hover:bg-[#eaf0f5]',
  }
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
