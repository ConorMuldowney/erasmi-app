'use client'
import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { ChevronUpDownIcon, CheckIcon } from '@heroicons/react/20/solid'

/**
 * Represents a single selectable option in the Select dropdown.
 * @typedef {Object} Option
 * @property {number} id - Unique identifier for the option.
 * @property {string} label - The text shown to the user.
 * @property {string} value - The actual value associated with the option.
 */
interface Option {
  id: number
  label: string
  value: string | boolean
}

/**
 * Props for the Select component.
 * @typedef {Object} SelectProps
 * @property {Option[]} options - Array of options to choose from.
 * @property {string} value - The currently selected value.
 * @property {(value: string) => void} onChange - Callback when a new option is selected.
 * @property {string} [className] - Additional CSS classes for the container.
 * @property {boolean} [disabled=false] - Disables interaction when true.
 * @property {string} [label] - Optional label displayed above the dropdown.
 */
interface SelectProps {
  options: Option[]
  value: string
  onChange: (value: string) => void
  className?: string
  disabled?: boolean
  label?: string
}

/**
 * A reusable dropdown component built with Headless UI and Tailwind CSS.
 * 
 * Displays a list of selectable options, supports accessibility and customization,
 * and works well within form interfaces. It accepts a `label`, `value`, and a list of `options`,
 * and calls `onChange` when the user selects a new option.
 * 
 * @component
 * @param {SelectProps} props - The props for the Select component.
 * @returns {JSX.Element} The rendered dropdown UI.
 */
export default function Select({
  options,
  value,
  onChange,
  className = '',
  disabled = false,
  label = '',
}: SelectProps) {
  // Find the selected option so we can display its label
  const selectedOption = options.find((opt) => opt.value === value)

  return (
    <Listbox value={value} onChange={onChange} disabled={disabled}>
      {label && (
        <Label className="block text-sm font-medium">
          {label}
        </Label>
      )}
      <div className={`relative mt-2 ${className}`}>
        <ListboxButton className="relative w-full cursor-pointer rounded-md bg-[var(--background)] text-[var(--text)] hover:text-[var(--accent)] py-1.5 pl-3 pr-10 text-left shadow-sm ring-1 ring-inset ring-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] hover:ring-[var(--accent)] sm:text-sm transition-all duration-300 ease-in-out">
          <span className="block truncate">
            {selectedOption ? selectedOption.label : 'Select...'}
          </span>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <ChevronUpDownIcon className="h-5 w-5 text-[var(--text)]" aria-hidden="true" />
          </span>
        </ListboxButton>

        <ListboxOptions className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-[var(--background)] text-[var(--text)] py-1 text-base shadow-lg ring-1 ring-[var(--accent)] ring-opacity-5 focus:outline-none sm:text-sm">
          {options.map((option) => (
            <ListboxOption
              key={option.id}
              value={option.value}
              className={({ active }) =>
                `relative cursor-pointer select-none py-2 pl-3 pr-9 ${
                  active ? 'bg-[var(--accent)] text-[var(--toggle-color)]' : 'text-[var(--text)'
                }`
              }
            >
              {({ selected }) => (
                <div className="hover:text-[var(--toggle-color)">
                  <span className={`block truncate ${selected ? 'font-semibold' : 'font-normal'}`}>
                    {option.label}
                  </span>
                  {selected && (
                    <span className="absolute inset-y-0 right-0 flex items-center pr-4">
                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  )}
                </div>
              )}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  )
}
