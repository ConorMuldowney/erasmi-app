import { useState, useCallback } from "react";

/**
 * A type representing validation errors for a form.
 * Each key corresponds to a form field and maps to a string error or null.
 */
type FormErrors<T> = Partial<Record<keyof T, string | null>>;

/**
 * Options for configuring the useForm hook.
 *
 * @template T - The shape of the form values object.
 */
interface UseFormOptions<T extends Record<string, unknown>> {
  /**
   * Initial values for the form fields.
   */
  initialValues: T;

  /**
   * Optional validation function that receives the current form values
   * and returns an object mapping field names to error messages or null.
   */
  validate?: (values: T) => FormErrors<T>;

  /**
   * Optional callback to be called when the form is submitted without validation errors.
   * Can be asynchronous.
   */
  onSubmit?: (values: T) => void | Promise<void>;
}

/**
 * A React hook for managing form state, validation, and submission.
 *
 * @template T - The shape of the form values object.
 * @param {UseFormOptions<T>} options - The options to configure the form hook.
 * @returns An object containing form state and handler functions.
 */
export function useForm<T extends Record<string, unknown>>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handler to update form values on input changes.
   * Supports inputs, textareas, and selects.
   */
  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const { name, value } = e.target;
      setValues((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  /**
   * Handler for form submission. Validates form, sets errors if any,
   * and calls the onSubmit callback if validation passes.
   */
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const validationErrors = validate ? validate(values) : {};
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length === 0) {
        setIsSubmitting(true);
        await onSubmit?.(values);
        setIsSubmitting(false);
      }
    },
    [values, validate, onSubmit]
  );

  /**
   * Resets the form values and errors to their initial state.
   */
  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
    setValues,
    setErrors,
  };
}

export default useForm;
