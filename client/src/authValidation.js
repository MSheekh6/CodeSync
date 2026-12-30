export function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function getPasswordRequirements(password) {
  return [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'At least one number', met: /\d/.test(password) },
    { label: 'At least one symbol', met: /[^A-Za-z0-9\s]/.test(password) }
  ];
}

export function isValidPassword(password) {
  return getPasswordRequirements(password).every((requirement) => requirement.met);
}
