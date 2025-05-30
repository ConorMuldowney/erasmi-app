export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
  disabled?: boolean;
}

export default function Toggle({
  checked,
  onChange,
  label,
  className = '',
  disabled = false,
}: ToggleProps) {
  return (
    <label
      className={`inline-flex items-center gap-2 cursor-pointer ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      {label && <span className="text-sm">{label}</span>}
      <span className="relative inline-block w-10 h-6">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
        />
        <span className="block w-full h-full rounded-full transition-all duration-300 ease-in-out bg-[var(--border)] peer-checked:bg-[var(--accent)]" />
        <span
          className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-[var(--toggle-color)] shadow-md transform transition-transform duration-300 ease-in-out ${
            checked ? 'translate-x-4' : ''
          }`}
        />
      </span>
    </label>
  );
}