import { StyleSheet } from 'react-native';
import { COLORS, SCREEN, SCREEN_PADDING } from '../../constants/theme';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: SCREEN_PADDING,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    flexDirection: 'row',
    borderWidth: 1,
  },
  header: {
    fontSize: 32,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
  },
  containerStyle: {
    justifyContent: 'space-between',
    width: SCREEN.WIDTH - 40,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  overlay: {
    backgroundColor: COLORS.BLACK_LIGHT,
  },
  listContent: {
    flexGrow: 1
  },
});

export default styles;
