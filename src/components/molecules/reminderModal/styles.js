import {StyleSheet} from 'react-native';
import {COLORS, SCREEN_PADDING} from '../../../constants';

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: SCREEN_PADDING,
  },
  container: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.BLACK,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.GREY,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.GREY_LIGHT,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.BLACK,
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: COLORS.GREY_LIGHT,
  },
  cancelButtonText: {
    color: COLORS.BLACK,
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: COLORS.BLUE,
  },
  submitButtonText: {
    color: COLORS.WHITE,
    fontSize: 16,
  },
});

export default styles;
