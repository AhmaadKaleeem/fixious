// After an invalid submit, send keyboard and screen-reader focus to the first field with an error.
// Waits a frame so React has rendered aria-invalid.
export function focusFirstInvalid(form) {
  requestAnimationFrame(() => form?.querySelector('[aria-invalid="true"]')?.focus())
}
