import STRINGS from '../constants/strings';

export const validateReminderName = value => {
  if (!value || typeof value !== 'string') {
    return {isValid: false, error: STRINGS.VALIDATION.NAME_REQUIRED};
  }

  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return {isValid: false, error: STRINGS.VALIDATION.NAME_REQUIRED};
  }

  if (trimmed.length > 50) {
    return {isValid: false, error: STRINGS.VALIDATION.NAME_MAX_LENGTH};
  }

  if (value !== trimmed) {
    return {isValid: false, error: STRINGS.VALIDATION.NO_LEADING_TRAILING_SPACES};
  }

  if (/\s{2,}/.test(value)) {
    return {isValid: false, error: STRINGS.VALIDATION.SINGLE_SPACE_BETWEEN};
  }

  if (!/^[a-zA-Z\s]+$/.test(value)) {
    return {isValid: false, error: STRINGS.VALIDATION.LETTERS_AND_SPACES_ONLY};
  }

  return {isValid: true};
};
