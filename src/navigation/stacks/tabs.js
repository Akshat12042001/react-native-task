import React, {useCallback, useState} from 'react';
import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {TouchableOpacity, Text} from 'react-native';
import {COLORS, NAVIGATION, STRINGS} from '../../constants';
import {AllUsersScreen, FavouritesScreen} from '../../screens';
import {ReminderModal} from '../../components/molecules/index';
import {scheduleReminderNotification} from '../../services';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const [reminderModalVisible, setReminderModalVisible] = useState(false);

  const handleReminderSubmit = useCallback(async name => {
    await scheduleReminderNotification(name);
  }, []);

  const SetReminderHeaderButton = useCallback(
    () => (
      <TouchableOpacity
        onPress={() => setReminderModalVisible(true)}
        style={{marginRight: 16}}>
        <Text style={{color: COLORS.WHITE, fontSize: 16}}>
          {STRINGS.SET_REMINDER}
        </Text>
      </TouchableOpacity>
    ),
    [],
  );

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {backgroundColor: COLORS.BLUE},
          tabBarActiveTintColor: COLORS.PRIMARY,
          tabBarInactiveTintColor: COLORS.GREY,
          headerStyle: {
            backgroundColor: COLORS.BLUE,
          },
          headerTintColor: COLORS.WHITE,
          headerShown: true,
          headerRight: SetReminderHeaderButton,
        }}>
        <Tab.Screen
          name={NAVIGATION.TABS.ALL_USERS_SCREEN}
          component={AllUsersScreen}
          options={{
            title: STRINGS.ALL_USERS_SCREEN.TITLE,
            tabBarLabel: STRINGS.ALL_USERS_SCREEN.TITLE,
          }}
        />
        <Tab.Screen
          name={NAVIGATION.TABS.FAVOURITES_SCREEN}
          component={FavouritesScreen}
          options={{
            title: STRINGS.FAVOURITES_SCREEN.TITLE,
            tabBarLabel: STRINGS.FAVOURITES_SCREEN.TITLE,
          }}
        />
      </Tab.Navigator>
      <ReminderModal
        visible={reminderModalVisible}
        onClose={() => setReminderModalVisible(false)}
        onSubmit={handleReminderSubmit}
      />
    </>
  );
};

export default TabNavigator;
