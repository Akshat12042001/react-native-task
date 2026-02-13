import React, {useCallback} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {StyledText} from '../../atoms';
import {ASSETS, COLORS} from '../../../constants';
import styles from './styles';

const ItemCard = ({
  user,
  isFavourite = false,
  onToggleFavourite,
  containerStyles = {},
}) => {
  const handlePress = useCallback(() => {
    onToggleFavourite?.();
  }, [onToggleFavourite]);

  return (
    <View style={[styles.card, containerStyles]}>
      <Image source={{uri: user?.avatar}} style={styles.avatar} />
      <View style={styles.content}>
        <StyledText size={16} color={COLORS.BLACK}>
          {[user?.first_name, user?.last_name].filter(Boolean).join(' ')}
        </StyledText>
      </View>
      <TouchableOpacity onPress={handlePress}>
        <Image
          source={
            isFavourite
              ? ASSETS.IMAGES.STAR_FILL_ICON
              : ASSETS.IMAGES.STAR_EMPTY_ICON
          }
          style={styles.star}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};
export default React.memo(ItemCard);
