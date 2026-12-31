import { getPasswordRequirements, isValidEmail, isValidPassword } from './authValidation';

test('validates email format', () => {
  expect(isValidEmail('person@example.com')).toBe(true);
  expect(isValidEmail('person@')).toBe(false);
  expect(isValidEmail('person example.com')).toBe(false);
});

test('requires a long password with a number and a symbol', () => {
  expect(isValidPassword('Secure123!')).toBe(true);
  expect(getPasswordRequirements('short1!').map(({ met }) => met)).toEqual([false, true, true]);
  expect(getPasswordRequirements('longpassword!').map(({ met }) => met)).toEqual([true, false, true]);
  expect(getPasswordRequirements('LongPass123').map(({ met }) => met)).toEqual([true, true, false]);
});
