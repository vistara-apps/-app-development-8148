import React from 'react'

const Card = ({ 
  children, 
  variant = 'elevated',
  className = '',
  hover = false,
  onClick 
}) => {
  const baseStyles = 'bg-surface rounded-lg'
  
  const variants = {
    elevated: 'shadow-card',
    outlined: 'border border-gray-200'
  }
  
  const hoverStyles = hover ? 'card-hover cursor-pointer' : ''
  
  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default Card