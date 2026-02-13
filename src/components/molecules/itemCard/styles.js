import {StyleSheet} from 'react-native';
import {COLORS} from '../../../constants';

const styles = StyleSheet.create({
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 28,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.GREY_LIGHT,
    borderRadius: 12,
    padding: 12,
    marginVertical: 10,
  },
  content: {
    flex: 1,
    marginLeft: 10,
  },
  star: {
    height: 30,
    width: 30,
  },
});

export default styles;
