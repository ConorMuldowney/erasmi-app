export interface ToggleProps {
  /**
   * Whether the toggle is on or off (controlled).
   */
  checked: boolean;

  /**
   * Called when the toggle is switched.
   * @param checked The new checked state.
   */
  onChange: (checked: boolean) => void;

  /**
   * Optional label displayed next to the toggle.
   */
  label?: string;

  /**
   * Optional additional class names.
   */
  className?: string;

  /**
   * Whether the toggle is disabled.
   */
  disabled?: boolean;
}

/**
 * A reusable toggle switch component.
 * @component
 */
export default function Toggle({
  checked,
  onChange,
  label,
  className = '',
  disabled = false,
}: ToggleProps) {
  return (
    <label className={`inline-flex items-center gap-2 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      {label && <span className="text-sm">{label}</span>}
      <span className="relative inline-block w-10 h-6">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
        />
        <span
          className="block w-full h-full rounded-full transition-all duration-300 ease-in-out bg-neutral-300 peer-checked:bg-[#FF7E6B]"
        />
        <span
          className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${
            checked ? 'translate-x-4' : ''
          }`}
        />
      </span>
    </label>
  );
}