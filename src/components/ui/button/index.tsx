interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
}

export default function Button ({
  children,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`m-1 px-4 py-2 w-full block text-base border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] rounded-md font-medium focus:outline-none cursor-pointer transition-colors duration-300 ease-in-out ${className}`}
    >
      {children}
    </button>
  );
};