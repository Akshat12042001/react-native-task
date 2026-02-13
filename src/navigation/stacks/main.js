import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {NAVIGATION, STRINGS} from '../../constants';
import config from '../config';
import TabNavigator from './tabs';
import {ReminderScreen} from '../../screens';

const Stack = createStackNavigator();

export default () => {
  return (
    <Stack.Navigator screenOptions={config}>
      <Stack.Screen
        name={NAVIGATION.STACKS.TABS}
        component={TabNavigator}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={NAVIGATION.SCREENS.REMINDER}
        component={ReminderScreen}
        options={{title: STRINGS.REMINDER.SCREEN_TITLE}}
      />
    </Stack.Navigator>
  );
};
