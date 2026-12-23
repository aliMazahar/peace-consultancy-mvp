import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
  as?: 'div' | 'button' | 'article';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
  onClick,
  as: Component = 'div',
}) => {
  const hoverClass = hoverable ? 'hover:shadow-lg hover:border-blue-300 transition-all duration-200' : '';

  return (
    <Component
      className={`bg-white rounded-xl border-2 border-blue-200 p-6 ${hoverClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </Component>
  );
};
