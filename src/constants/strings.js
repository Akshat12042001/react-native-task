export default {
  ALL_USERS_SCREEN: {
    TITLE: 'All Users',
  },
  FAVOURITES_SCREEN: {
    TITLE: 'Favourites',
  },
  SET_REMINDER: 'Set Reminder',
  SEARCH_PLACEHOLDER: 'Search by name...',
  REMINDER: {
    SCREEN_TITLE: 'Reminder',
    MODAL_TITLE: 'Set Reminder',
    MODAL_SUBTITLE: 'Enter a name for your reminder (letters only, max 50 characters)',
    PLACEHOLDER: 'Enter name...',
    CANCEL: 'Cancel',
    SUBMIT: 'Submit',
    MESSAGE: name => `Here is your reminder ${name}!`,
    NOTIFICATION_TITLE: 'Reminder',
    NOTIFICATION_BODY: name => `Here is your reminder: ${name}!`,
    CHANNEL_NAME: 'Reminders',
  },
  VALIDATION: {
    NAME_REQUIRED: 'Name is required',
    NAME_MAX_LENGTH: 'Name must be 50 characters or less',
    NO_LEADING_TRAILING_SPACES: 'No leading or trailing spaces allowed',
    SINGLE_SPACE_BETWEEN: 'Only single space between words allowed',
    LETTERS_AND_SPACES_ONLY: 'Only letters and spaces allowed',
  },
  LOADING: 'Loading...',
};
