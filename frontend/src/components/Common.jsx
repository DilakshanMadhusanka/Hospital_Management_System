import { AlertCircle } from 'lucide-react';

export const Alert = ({ type = 'info', message, onClose }) => {
  const bgColor = {
    success: 'bg-success',
    error: 'bg-danger',
    warning: 'bg-warning',
    info: 'bg-accent',
  }[type];

  return (
    <div className={`${bgColor} text-white p-4 rounded-lg mb-4 flex items-center justify-between`}>
      <div className="flex items-center gap-2">
        <AlertCircle size={20} />
        <span>{message}</span>
      </div>
      {onClose && (
        <button onClick={onClose} className="text-white font-bold">
          ×
        </button>
      )}
    </div>
  );
};

export const Button = ({ children, variant = 'primary', size = 'md', ...props }) => {
  const baseClasses = 'font-semibold rounded transition cursor-pointer';
  const variants = {
    primary: 'bg-accent text-white hover:bg-blue-600',
    danger: 'bg-danger text-white hover:bg-red-600',
    secondary: 'bg-secondary text-white hover:bg-gray-600',
    outline: 'border-2 border-accent text-accent hover:bg-accent hover:text-white',
  };

  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
};

export const Input = ({ label, error, ...props }) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent ${
          error ? 'border-danger' : 'border-gray-300'
        }`}
        {...props}
      />
      {error && <p className="text-danger text-sm mt-1">{error}</p>}
    </div>
  );
};

export const Select = ({ label, options, error, ...props }) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <select
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent ${
          error ? 'border-danger' : 'border-gray-300'
        }`}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-danger text-sm mt-1">{error}</p>}
    </div>
  );
};

export const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
  </div>
);

export const EmptyState = ({ message }) => (
  <div className="text-center py-12">
    <p className="text-gray-500 text-lg">{message}</p>
  </div>
);
