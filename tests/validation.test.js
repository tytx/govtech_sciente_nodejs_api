const { isValidEmail } = require('../src/middleware/validation');

describe('Validation Middleware - isValidEmail', () => {

  // Test 1: Valid email addresses
  test('should return true for valid email addresses', () => {
    expect(isValidEmail('teacher@example.com')).toBe(true);
    expect(isValidEmail('student123@school.edu')).toBe(true);
    expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
  });

  // Test 2: Invalid email - missing @
  test('should return false for email missing @', () => {
    expect(isValidEmail('invalidemail.com')).toBe(false);
  });

  // Test 3: Invalid email - missing domain
  test('should return false for email missing domain', () => {
    expect(isValidEmail('user@')).toBe(false);
    expect(isValidEmail('user@domain')).toBe(false);
  });

  // Test 4: Invalid email - contains spaces
  test('should return false for email with spaces', () => {
    expect(isValidEmail('user name@domain.com')).toBe(false);
    expect(isValidEmail('user@domain name.com')).toBe(false);
  });

  // Test 5: Invalid email - empty string
  test('should return false for empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });

  // Test 6: Invalid email - special characters only
  test('should return false for invalid formats', () => {
    expect(isValidEmail('@domain.com')).toBe(false);
    expect(isValidEmail('user@@domain.com')).toBe(false);
  });

});
