import { Platform, StyleSheet } from 'react-native';
import { COLORS, SCREEN_PADDING } from '../../../constants';

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  input: {
    backgroundColor: COLORS.GREY_LIGHT,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    fontSize: 16,
    color: COLORS.BLACK,
  },
});

export default styles;
