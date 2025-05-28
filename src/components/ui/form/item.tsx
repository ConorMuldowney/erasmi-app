import React from "react";

interface FormItemProps {
  /**
   * The label text displayed above the form control.
   */
  label?: string;
  /**
   * The `id` of the form control this label is associated with.
   */
  htmlFor?: string;
  /**
   * Error message to display below the form control. If present, will be styled accordingly.
   */
  error?: string | null;
  /**
   * The form control element(s), e.g., input, select, textarea.
   */
  children: React.ReactNode;
}

/**
 * A wrapper component for form controls that provides label, error display, and spacing.
 *
 * @param {FormItemProps} props - Props for the FormItem component.
 * @returns JSX.Element
 *
 * @example
 * ```tsx
 * <Form.Item label="Username" htmlFor="username" error={errors.username}>
 *   <input
 *     id="username"
 *     name="username"
 *     value={values.username}
 *     onChange={handleChange}
 *     className="input-class"
 *   />
 * </Form.Item>
 * ```
 */
export default function FormItem({ label, htmlFor, error, children }: FormItemProps) {
  return (
    <div className="sm:col-span-6">
      {label && (
        <label
          htmlFor={htmlFor}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
