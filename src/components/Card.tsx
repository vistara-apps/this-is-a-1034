import React, { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'interactive'
  onClick?: () => void
}

export default function Card({ children, className = '', variant = 'default', onClick }: CardProps) {
  const baseClasses = 'bg-surface rounded-lg border border-gray-800 shadow-card'
  const variantClasses = {
    default: '',
    interactive: 'hover:bg-gray-800/50 cursor-pointer transition-colors duration-150'
  }
  
  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}