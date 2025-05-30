interface InputProps {
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  name?: string;
}

export default function Input ({
  type = 'text',
  value,
  onChange,
  placeholder = '',
  className = '',
  disabled = false,
  name,
}: InputProps) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      name={name}
      className={`m-1 px-4 py-2 w-full block text-base border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] rounded-md font-medium focus:outline-none cursor-pointer transition-colors duration-300 ease-in-out ${className}`}
    />
  );
};