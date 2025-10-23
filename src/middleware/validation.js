// Email validation regex check
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validation middleware for register endpoint
const validateRegister = (req, res, next) => {
  const { teacher, students } = req.body;

  if (!teacher) {
    return res.status(400).json({ message: 'Teacher email is required' });
  }

  if (!isValidEmail(teacher)) {
    return res.status(400).json({ message: 'Invalid teacher email format' });
  }

  if (!students || !Array.isArray(students) || students.length === 0) {
    return res.status(400).json({ message: 'Students array is required and must not be empty' });
  }

  for (const student of students) {
    if (!isValidEmail(student)) {
      return res.status(400).json({ message: `Invalid student email format: ${student}` });
    }
  }

  next();
};

// Validation middleware for commonstudents endpoint
const validateCommonStudents = (req, res, next) => {
  const teacher = req.query.teacher;

  if (!teacher) {
    return res.status(400).json({ message: 'At least one teacher email is required' });
  }

  const teachers = Array.isArray(teacher) ? teacher : [teacher];

  for (const t of teachers) {
    if (!isValidEmail(t)) {
      return res.status(400).json({ message: `Invalid teacher email format: ${t}` });
    }
  }

  next();
};

// Validation middleware for suspend endpoint
const validateSuspend = (req, res, next) => {
  const { student } = req.body;

  if (!student) {
    return res.status(400).json({ message: 'Student email is required' });
  }

  if (!isValidEmail(student)) {
    return res.status(400).json({ message: 'Invalid student email format' });
  }

  next();
};

// Validation middleware for retrievefornotifications endpoint
const validateRetrieveForNotifications = (req, res, next) => {
  const { teacher, notification } = req.body;

  if (!teacher) {
    return res.status(400).json({ message: 'Teacher email is required' });
  }

  if (!isValidEmail(teacher)) {
    return res.status(400).json({ message: 'Invalid teacher email format' });
  }

  if (!notification) {
    return res.status(400).json({ message: 'Notification text is required' });
  }

  if (typeof notification !== 'string') {
    return res.status(400).json({ message: 'Notification must be a string' });
  }

  next();
};

module.exports = {
  validateRegister,
  validateCommonStudents,
  validateSuspend,
  validateRetrieveForNotifications,
  isValidEmail
};
