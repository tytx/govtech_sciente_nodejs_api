const { extractMentions } = require('../src/utils/extractMentions');

describe('Extract Mentions Utility', () => {

  // Test 7: Extract single mention
  test('should extract single email mention from text', () => {
    const text = 'Hello @student@example.com';
    const result = extractMentions(text);
    expect(result).toEqual(['student@example.com']);
  });

  // Test 8: Extract multiple mentions
  test('should extract multiple email mentions from text', () => {
    const text = 'Hello @student1@example.com and @student2@school.edu';
    const result = extractMentions(text);
    expect(result).toEqual(['student1@example.com', 'student2@school.edu']);
  });

  test('should return empty array when no mentions found', () => {
    const text = 'Hello everyone, this is a notification';
    const result = extractMentions(text);
    expect(result).toEqual([]);
  });

  test('should return unique mentions only', () => {
    const text = 'Hey @student@example.com and @student@example.com';
    const result = extractMentions(text);
    expect(result).toEqual(['student@example.com']);
    expect(result.length).toBe(1);
  });

  test('should handle null or undefined input gracefully', () => {
    expect(extractMentions(null)).toEqual([]);
    expect(extractMentions(undefined)).toEqual([]);
    expect(extractMentions('')).toEqual([]);
  });

});
