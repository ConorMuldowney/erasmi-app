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
          className="inline-flex items-center cursor-pointer"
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
            className={`w-4 h-4 mr-2 inline-block rounded-full border border-neutral-300 ${
              value === option.value ? "bg-[#FF7E6B]" : "bg-transparent"
            }`}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
};