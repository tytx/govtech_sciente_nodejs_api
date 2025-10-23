const TeacherService = require('../src/services/teacherService');
const TeacherModel = require('../src/models/teacherModel');
const StudentModel = require('../src/models/studentModel');
const TeacherStudentModel = require('../src/models/teacherStudentModel');

// Mock the model dependencies
jest.mock('../src/models/teacherModel');
jest.mock('../src/models/studentModel');
jest.mock('../src/models/teacherStudentModel');

describe('TeacherService - Unit Tests', () => {

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('registerStudents', () => {

    // Test 1: Successfully register students to teacher
    test('should register students to a teacher successfully', async () => {
      TeacherModel.getOrCreateId.mockResolvedValue(1);
      StudentModel.getOrCreateId.mockResolvedValueOnce(101).mockResolvedValueOnce(102);
      TeacherStudentModel.registerStudents.mockResolvedValue(true);

      const result = await TeacherService.registerStudents(
        'teacher@example.com',
        ['student1@example.com', 'student2@example.com']
      );

      expect(result).toEqual({ success: true });
      expect(TeacherModel.getOrCreateId).toHaveBeenCalledWith('teacher@example.com');
      expect(StudentModel.getOrCreateId).toHaveBeenCalledTimes(2);
      expect(TeacherStudentModel.registerStudents).toHaveBeenCalledWith(1, [101, 102]);
    });

  });

  describe('getCommonStudents', () => {

    // Test 2: Return common students for multiple teachers
    test('should return common students for given teachers', async () => {
      TeacherModel.findByEmail.mockResolvedValueOnce({ id: 1 }).mockResolvedValueOnce({ id: 2 });
      StudentModel.getCommonStudents.mockResolvedValue(['student@example.com']);

      const result = await TeacherService.getCommonStudents([
        'teacher1@example.com',
        'teacher2@example.com'
      ]);

      expect(result).toEqual(['student@example.com']);
      expect(TeacherModel.findByEmail).toHaveBeenCalledTimes(2);
      expect(StudentModel.getCommonStudents).toHaveBeenCalledWith([1, 2]);
    });

    // Test 3: Return empty array when teacher doesn't exist
    test('should return empty array when teacher does not exist', async () => {
      TeacherModel.findByEmail.mockResolvedValue(null);

      const result = await TeacherService.getCommonStudents(['nonexistent@example.com']);

      expect(result).toEqual([]);
      expect(StudentModel.getCommonStudents).not.toHaveBeenCalled();
    });

  });

  describe('suspendStudent', () => {

    // Test 4: Successfully suspend a student
    test('should suspend a student successfully', async () => {
      StudentModel.findByEmail.mockResolvedValue({ id: 1, email: 'student@example.com' });
      StudentModel.suspend.mockResolvedValue(true);

      const result = await TeacherService.suspendStudent('student@example.com');

      expect(result).toEqual({ success: true });
      expect(StudentModel.findByEmail).toHaveBeenCalledWith('student@example.com');
      expect(StudentModel.suspend).toHaveBeenCalledWith('student@example.com');
    });

    // Test 5: Throw error when student not found
    test('should throw 404 error when student does not exist', async () => {
      StudentModel.findByEmail.mockResolvedValue(null);

      await expect(
        TeacherService.suspendStudent('nonexistent@example.com')
      ).rejects.toThrow('Student not found');

      expect(StudentModel.suspend).not.toHaveBeenCalled();
    });

  });

  describe('retrieveForNotifications', () => {

    // Test 6: Get recipients - registered students only
    test('should return registered students when no mentions', async () => {
      TeacherModel.findByEmail.mockResolvedValue({ id: 1 });
      StudentModel.getStudentsByTeacher.mockResolvedValue(['student1@example.com', 'student2@example.com']);

      const result = await TeacherService.retrieveForNotifications(
        'teacher@example.com',
        'Hello everyone'
      );

      expect(result).toEqual(['student1@example.com', 'student2@example.com']);
    });

    // Test 7: Get recipients - includes mentioned students
    test('should include mentioned students who are not suspended', async () => {
      TeacherModel.findByEmail.mockResolvedValue({ id: 1 });
      StudentModel.getStudentsByTeacher.mockResolvedValue(['student1@example.com']);
      StudentModel.isSuspended.mockResolvedValue(false);

      const result = await TeacherService.retrieveForNotifications(
        'teacher@example.com',
        'Hello @student2@example.com'
      );

      expect(result).toContain('student1@example.com');
      expect(result).toContain('student2@example.com');
    });

    // Test 8: Exclude suspended mentioned students
    test('should exclude mentioned students who are suspended', async () => {
      TeacherModel.findByEmail.mockResolvedValue({ id: 1 });
      StudentModel.getStudentsByTeacher.mockResolvedValue(['student1@example.com']);
      StudentModel.isSuspended.mockResolvedValue(true);

      const result = await TeacherService.retrieveForNotifications(
        'teacher@example.com',
        'Hello @suspended@example.com'
      );

      expect(result).toEqual(['student1@example.com']);
      expect(result).not.toContain('suspended@example.com');
    });

    // Test 9: Remove duplicate recipients
    test('should remove duplicate recipients', async () => {
      TeacherModel.findByEmail.mockResolvedValue({ id: 1 });
      StudentModel.getStudentsByTeacher.mockResolvedValue(['student@example.com']);
      StudentModel.isSuspended.mockResolvedValue(false);

      const result = await TeacherService.retrieveForNotifications(
        'teacher@example.com',
        'Hello @student@example.com'
      );

      expect(result).toEqual(['student@example.com']);
      expect(result.length).toBe(1);
    });

    // Test 10: Handle teacher not found gracefully
    test('should handle when teacher is not found', async () => {
      TeacherModel.findByEmail.mockResolvedValue(null);
      StudentModel.isSuspended.mockResolvedValue(false);

      const result = await TeacherService.retrieveForNotifications(
        'nonexistent@example.com',
        'Hello @student@example.com'
      );

      expect(result).toEqual(['student@example.com']);
      expect(StudentModel.getStudentsByTeacher).not.toHaveBeenCalled();
    });

  });

});
