export function validateForm(form: HTMLFormElement): Record<string, string> {
  const errors: Record<string, string> = {};
  const fields = Array.from(form.elements).filter(
    (element): element is HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement =>
      element instanceof HTMLInputElement ||
      element instanceof HTMLTextAreaElement ||
      element instanceof HTMLSelectElement,
  );

  for (const field of fields) {
    if (!field.willValidate || field.validity.valid) continue;
    errors[field.name || field.id] =
      field.validationMessage || "Please check this field.";
  }

  return errors;
}
