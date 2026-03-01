import React from 'react';

interface Props {
  title?: string;
  subtitle?: string;
  image?: string;
  children?: React.ReactNode;
  className?: string;
}

const Card: React.FC<Props> = ({ title, subtitle, image, children, className = '' }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}>
      {image ? (
        <div className="h-56 sm:h-64 overflow-hidden bg-gray-100 flex items-center justify-center">
          <img src={image} alt={title} className="w-full h-full object-cover block" />
        </div>
      ) : (
        <div className="h-56 sm:h-64 bg-gray-100 flex items-center justify-center text-gray-400">
          No image
        </div>
      )}
      <div className="p-4">
        {title && <h3 className="text-xl font-semibold text-gray-800">{title}</h3>}
        {subtitle && <p className="text-gray-600">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
};

export default Card;
