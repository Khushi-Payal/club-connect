export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function validatePassword(password) {
  const value = String(password || '');
  if (value.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  return '';
}

export function validateRegistrationForm({
  fullName,
  email,
  studentId,
  department,
  academicYear,
  password,
  confirmPassword,
}) {
  const errors = {};
  if (!fullName || fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid university email address.';
  }
  if (!studentId || studentId.trim().length < 4) {
    errors.studentId = 'Please enter a valid Student ID (e.g. CC2026-104).';
  }
  if (!department) {
    errors.department = 'Please select your academic department.';
  }
  if (!academicYear) {
    errors.academicYear = 'Please select your academic year.';
  }
  const passwordError = validatePassword(password);
  if (passwordError) {
    errors.password = passwordError;
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

export function validateContactForm({ name, email, subject, message }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!subject || subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (!message || message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  return errors;
}
