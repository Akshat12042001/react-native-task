import React from 'react';
import {View, StyleSheet} from 'react-native';
import {ScreenContainer, StyledText} from '../../components/atoms/index';
import {COLORS, STRINGS} from '../../constants';

const ReminderScreen = ({route}) => {
  const name = route?.params?.name || '';

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <StyledText size={24} color={COLORS.BLACK}>
          {STRINGS.REMINDER.MESSAGE(name)}
        </StyledText>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});

export default ReminderScreen;
