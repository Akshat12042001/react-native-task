import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainStack from './stacks/main';
import { NavigationService } from '../services';
import { createStackNavigator } from '@react-navigation/stack';
import config from './config';
import { NAVIGATION } from '../constants';
import notifee, { EventType } from '@notifee/react-native';

const Stack = createStackNavigator();

const navigateToReminder = name => {
  const nav = NavigationService.getNavigator();
  if (nav && name) {
    nav.navigate(NAVIGATION.STACKS.MAIN, {
      screen: NAVIGATION.SCREENS.REMINDER,
      params: { name },
    });
  }
};

const checkInitialNotificationAndNavigate = () => {
  notifee.getInitialNotification().then(initialNotification => {
    const name = initialNotification?.notification?.data?.name;
    if (name) {
      navigateToReminder(name);
    }
  });
};

class AppNavigator extends React.Component {
  isNavigationReadyRef = false;

  componentDidMount() {
    this.unsubscribeForeground = notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.PRESS && detail?.notification?.data?.name) {
        navigateToReminder(detail.notification.data.name);
      }
    });
    this.unsubscribeBackground = notifee.onBackgroundEvent(
      async ({ type, detail }) => {
        if (type === EventType.PRESS && detail?.notification?.data?.name) {
          navigateToReminder(detail.notification.data.name);
        }
      },
    );
  }

  componentWillUnmount() {
    if (this.unsubscribeForeground) {
      this.unsubscribeForeground();
    }
    if (this.unsubscribeBackground) {
      this.unsubscribeBackground();
    }
  }

  handleNavigationReady = () => {
    if (!this.isNavigationReadyRef) {
      this.isNavigationReadyRef = true;
      checkInitialNotificationAndNavigate();
    }
  };

  render() {
    return (
      <NavigationContainer
        ref={ref => NavigationService.setNavigatorRef(ref)}
        onReady={this.handleNavigationReady}>
        <Stack.Navigator screenOptions={config}>
          <Stack.Screen name={NAVIGATION.STACKS.MAIN} component={MainStack} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
}

export default AppNavigator;
