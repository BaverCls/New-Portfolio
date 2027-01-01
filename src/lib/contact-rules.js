// Shared by the form and the server function, so both accept exactly the same messages.
export const limits = { name: 80, email: 120, message: 2000, minMessage: 10 };

export const rules = {
  name: value => value.trim().length > 0 && value.length <= limits.name,
  email: value => value.length <= limits.email && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;".]{2,}$/.test(value.trim()),
  consent: value => value === true,
  message: value => value.trim().length >= limits.minMessage && value.length <= limits.message,
};
