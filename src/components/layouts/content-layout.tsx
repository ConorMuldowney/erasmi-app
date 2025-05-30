import React from 'react';

interface ContentLayoutProps {
  /** Optional title displayed at the top */
  title?: string;
  /** Optional subtitle displayed below the title */
  subtitle?: string;
  /** Optional header content (e.g., actions or buttons) */
  header?: React.ReactNode;
  /** Main content to be displayed inside the layout */
  children: React.ReactNode;
  /** Optional custom className for outer layout */
  className?: string;
}

/**
 * A reusable layout component for page content.
 * Includes optional title, subtitle, header area, and content wrapper.
 */
const ContentLayout: React.FC<ContentLayoutProps> = ({
  title,
  subtitle,
  header,
  children,
  className = '',
}) => {
  return (
    <div className={`w-full max-w-7xl mx-auto px-4 py-6 ${className}`}>
      {(title || header) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
          {title && (
            <div>
              <h1 className="text-xl font-semibold leading-tight">{title}</h1>
              {subtitle && <p className="text-sm leading-snug">{subtitle}</p>}
            </div>
          )}
          {header && <div>{header}</div>}
        </div>
      )}

      <div className="rounded-lg border p-4">{children}</div>
    </div>
  );
};

export default ContentLayout;
