interface FormSectionProps {
  /**
   * Optional title displayed at the top of the section.
   */
  title?: string;

  /**
   * Optional description text displayed below the title.
   */
  description?: string;

  /**
   * The content of the form section, typically form fields or groups of inputs.
   */
  children: React.ReactNode;
}

/**
 * A form section component that groups related form fields together
 * with an optional title and description.
 *
 * @param {FormSectionProps} props - The props for the FormSection component.
 * @returns A styled section element containing form fields and optional header.
 */
export default function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <div className="border-b border-gray-900/10 pb-12">
      {title && <h2 className="text-base font-semibold text-gray-900">{title}</h2>}
      {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
        {children}
      </div>
    </div>
  );
}