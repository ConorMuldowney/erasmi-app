type Option = {
  label: string;
  value: string;
};

type RadioProps = {
  name?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export default function Radio({
  name = "",
  options,
  value,
  onChange,
  className = "",
}: RadioProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {options.map((option) => (
        <label
          key={option.value}
          className={`group inline-flex items-center cursor-pointer ${
            value === option.value ? "text-[var(--accent)]" : "text-inherit"
          } hover:text-[var(--accent)] transition-colors duration-300 ease-in-out`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="hidden"
          />
          <span
            className={`w-4 h-4 mr-2 inline-block rounded-full border
              ${value === option.value ? "bg-[var(--accent)] border-[var(--accent)]" : "bg-transparent border-[var(--border)]"}
              group-hover:border-[var(--accent)] transition-colors duration-300 ease-in-out`}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
};