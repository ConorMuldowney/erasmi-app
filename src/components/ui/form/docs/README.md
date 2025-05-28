
# 🧾 Form Component

This is a customizable `Form` component, a `useForm` hook for state management, a `Form.Section` component for grouped UI, and a `Form.Item` component for wrapping individual form controls with labels and error display.

---

## 📄 `useForm`

**Path**: `components/form/useForm.ts`

A custom React hook to manage form state, validation, and submission.

### ✅ Signature

```tsx
useForm<T>({
  initialValues,
  validate,
  onSubmit
})
```

### 🔧 Parameters

| Name           | Type                        | Description                                                                 |
|----------------|-----------------------------|-----------------------------------------------------------------------------|
| `initialValues`| `T`                         | An object representing initial form field values.                          |
| `validate`     | `(values: T) => Partial<Record<keyof T, string>>` | _(Optional)_ Validation function. Returns an object with field errors. |
| `onSubmit`     | `(values: T) => void \| Promise<void>` | _(Optional)_ Called on successful form submission. |

### 🔄 Returns

| Name             | Type                                     | Description                              |
|------------------|------------------------------------------|------------------------------------------|
| `values`         | `T`                                      | Current form field values.               |
| `errors`         | `Partial<Record<keyof T, string>>`       | Validation errors.                       |
| `isSubmitting`   | `boolean`                                | Whether the form is submitting.          |
| `handleChange`   | `(e: React.ChangeEvent<HTMLInputElement>) => void` | Input change handler.         |
| `handleSubmit`   | `(e: React.FormEvent) => void`           | Submit handler for the form.             |
| `resetForm`      | `() => void`                             | Reset to initial state.                  |
| `setValues`      | `Dispatch<SetStateAction<T>>`            | Set form values manually.                |
| `setErrors`      | `Dispatch<SetStateAction<FormErrors>>`   | Set form errors manually.                |

### 🧪 Example

```tsx
const form = useForm({
  initialValues: { name: "" },
  validate: (values) => ({
    name: values.name ? "" : "Required"
  }),
  onSubmit: (values) => {
    console.log("Submitted:", values);
  }
});
```

---

## 🧱 `Form`

**Path**: `components/form/form.tsx`  
The base `Form` component that wraps an HTML `<form>` and forwards refs and event handlers.

### ✅ Props

Inherits all native `<form>` props plus:

| Name       | Type                             | Description                |
|------------|----------------------------------|----------------------------|
| `title`    | `string`                        | Optional title above form  |
| `description` | `string`                     | Optional description text  |
| `children` | `React.ReactNode`                | Form contents              |
| `onSubmit` | `(e: React.FormEvent) => void`   | Submit handler (typically from `useForm`) |
| `footer`   | `React.ReactNode`                | Optional footer content    |

### 🧪 Example

```tsx
<Form title="Contact Us" description="Please fill out the form" onSubmit={form.handleSubmit}>
  <input name="email" onChange={form.handleChange} />
</Form>
```

---

## 🧱 `Form.Section`

**Path**: `components/form/section.tsx`  
Utility component for grouping form fields under a title and description.

### ✅ Props

| Name       | Type              | Description              |
|------------|-------------------|--------------------------|
| `title`    | `string`          | Section heading          |
| `description` | `string`        | Section description text |
| `children` | `React.ReactNode` | Nested form components   |

### 🧪 Example

```tsx
<Form.Section title="User Info" description="Basic user details">
  <input name="name" />
  <input name="email" />
</Form.Section>
```

---

## 🧩 `Form.Item`

**Path**: `components/form/Item.tsx`  
A wrapper component for individual form controls that provides label, error message, and layout styling.

### ✅ Props

| Name       | Type                 | Description                                  |
|------------|----------------------|----------------------------------------------|
| `label`    | `string`             | Text label displayed above the control      |
| `htmlFor`  | `string`             | The id of the input this label is associated with |
| `error`    | `string \| null`     | Error message displayed below the control   |
| `children` | `React.ReactNode`    | The form control element(s)                   |

### 🧪 Example

```tsx
<Form.Item label="Username" htmlFor="username" error={form.errors.username}>
  <input
    id="username"
    name="username"
    value={form.values.username}
    onChange={form.handleChange}
  />
</Form.Item>
```

---

## 🧩 Composite Import Usage

With the following in your `components/form/index.tsx`:

```ts
import Form from "./form";
import useForm from './useForm';
import Section from "./section";
import Item from "./Item";

const FormExport = Object.assign(Form, { Section, Item, useForm });
export default FormExport;
```

You can use everything like:

```tsx
import Form from "@/components/form";

const form = Form.useForm({ initialValues: { name: "" } });

<Form onSubmit={form.handleSubmit}>
  <Form.Section title="Contact">
    <Form.Item label="Name" htmlFor="name" error={form.errors.name}>
      <input name="name" id="name" onChange={form.handleChange} />
    </Form.Item>
  </Form.Section>
</Form>
```

