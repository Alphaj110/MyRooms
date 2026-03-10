import React from 'react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  ...props
}) {
  const baseStyles =
    'font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-neutral-900';

  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 disabled:bg-primary-400',
    secondary: 'bg-neutral-200 dark:bg-neutral-700 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-300 dark:hover:bg-neutral-600 focus:ring-neutral-400 disabled:bg-neutral-100',
    accent: 'bg-accent-500 text-white hover:bg-accent-600 focus:ring-accent-400 disabled:bg-accent-400',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 disabled:bg-red-400',
    ghost: 'text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900 focus:ring-primary-200 disabled:text-neutral-400',
  };

  const sizes = {
    xs: 'px-2 py-1 text-xs gap-1',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const classes = `
    ${baseStyles}
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? 'w-full' : ''}
    ${disabled || loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
  `;

  return (
    <button type={type} className={classes} disabled={disabled || loading} {...props}>
      {loading && (
        <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.3" />
          <path
            d="M12 2a10 10 0 0110 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="1"
          />
        </svg>
      )}
      {children}
    </button>
  );
}

export function Input({
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  error = false,
  helpText,
  label,
  required = false,
  ...props
}) {
  return (
    <div className="flex flex-col">
      {label && (
        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`
          px-4 py-2 rounded-lg border-2 transition-colors duration-200
          text-neutral-900 dark:text-neutral-100
          bg-white dark:bg-neutral-800
          placeholder-neutral-400 dark:placeholder-neutral-500
          focus:outline-none focus:ring-0
          ${
            error
              ? 'border-red-500 focus:border-red-600'
              : 'border-neutral-200 dark:border-neutral-700 focus:border-primary-500 dark:focus:border-primary-400'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        {...props}
      />
      {helpText && (
        <p className={`text-xs mt-1 ${error ? 'text-red-500' : 'text-neutral-500'}`}>{helpText}</p>
      )}
    </div>
  );
}

export function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`
        bg-white dark:bg-neutral-800
        rounded-2xl
        shadow-sm
        border border-neutral-100 dark:border-neutral-700
        transition-all duration-200
        hover:shadow-md
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`px-6 py-4 border-b border-neutral-100 dark:border-neutral-700 ${className}`}>{children}</div>;
}

export function CardContent({ children, className = '' }) {
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return <div className={`px-6 py-4 border-t border-neutral-100 dark:border-neutral-700 flex gap-2 justify-end ${className}`}>{children}</div>;
}

export function Badge({ children, variant = 'primary', size = 'md', icon: Icon }) {
  const variants = {
    primary: 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200',
    secondary: 'bg-secondary-100 dark:bg-secondary-900 text-secondary-800 dark:text-secondary-200',
    accent: 'bg-accent-100 dark:bg-accent-900 text-accent-800 dark:text-accent-200',
    success: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    warning: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
    error: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span className={`inline-flex items-center gap-1 font-medium rounded-full ${variants[variant]} ${sizes[size]}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}

export function Empty({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {Icon && <Icon className="w-16 h-16 text-neutral-300 dark:text-neutral-600 mb-4" />}
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">{title}</h3>
      {description && <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-4 text-center">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}

export function LoadingSkeleton({ count = 3, variant = 'card' }) {
  if (variant === 'card') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <Card key={i} className="animate-pulse-subtle">
            <CardContent className="space-y-3">
              <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-3/4"></div>
              <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="h-12 bg-neutral-200 dark:bg-neutral-700 rounded animate-pulse-subtle"></div>
        ))}
      </div>
    );
  }

  return null;
}
