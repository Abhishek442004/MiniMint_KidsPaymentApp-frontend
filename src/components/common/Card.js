import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  gradient = false,
  hover = false,
  padding = 'md',
  onClick
}) => {
  const baseClasses = 'rounded-3xl shadow-lg transition';
  
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const backgroundClass = gradient 
    ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white' 
    : 'bg-white';

  const hoverClass = hover ? 'hover:shadow-xl transform hover:scale-105 cursor-pointer' : '';

  return (
    <div 
      className={`${baseClasses} ${backgroundClass} ${paddingClasses[padding]} ${hoverClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;