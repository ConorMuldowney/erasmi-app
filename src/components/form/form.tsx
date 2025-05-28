interface FormProps {
  /**
   * Optional title displayed at the top of the form.
   */
  title?: string;

  /**
   * Optional description text displayed below the title.
   */
  description?: string;

  /**
   * The form content, usually form fields and related components.
   */
  children?: React.ReactNode;

  /**
   * Callback function invoked when the form is submitted.
   * @param e - Form submission event
   */
  onSubmit?: (e: React.FormEvent) => void;

  /**
   * Optional footer content rendered at the bottom of the form.
   */
  footer?: React.ReactNode;
}

/**
 * A form component that renders a styled form with an optional title,
 * description, and footer. It handles the form submission event.
 *
 * @param {FormProps} props - The props for the Form component.
 * @returns A React form element with layout and optional sections.
 */
export default function Form({
  title,
  description,
  children,
  onSubmit,
  footer,
}: FormProps) {
  return (
    <form onSubmit={onSubmit}>
      <div className="space-y-12">
        {(title || description) && (
          <div className="border-b border-gray-900/10 pb-12">
            {title && <h2 className="text-base font-semibold text-gray-900">{title}</h2>}
            {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
          </div>
        )}
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
          {children}
        </div>
        {footer && (
          <div className="pt-5">
            {footer}
          </div>
        )}
      </div>
    </form>
  );
}