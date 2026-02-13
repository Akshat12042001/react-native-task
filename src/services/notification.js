import notifee, {
  AndroidImportance,
  AndroidCategory,
  TimestampTrigger,
  TriggerType,
} from '@notifee/react-native';
import { Platform } from 'react-native';
import STRINGS from '../constants/strings';

const REMINDER_CHANNEL_ID = 'reminder-channel';

export const createReminderChannel = async () => {
  if (Platform.OS === 'android') {
    await notifee.requestPermission();
  }
  await notifee.createChannel({
    id: REMINDER_CHANNEL_ID,
    name: STRINGS.REMINDER.CHANNEL_NAME,
    importance: AndroidImportance.HIGH,
  });
};

export const scheduleReminderNotification = async name => {
  await createReminderChannel();

  const trigger = {
    type: TriggerType.TIMESTAMP,
    timestamp: Date.now() + 10 * 1000,
    alarmManager: true,
  };

  await notifee.createTriggerNotification(
    {
      id: `reminder-${Date.now()}`,
      title: STRINGS.REMINDER.NOTIFICATION_TITLE,
      body: STRINGS.REMINDER.NOTIFICATION_BODY(name),
      data: { name },
      android: {
        channelId: REMINDER_CHANNEL_ID,
        importance: AndroidImportance.HIGH,
        category: AndroidCategory.ALARM,
        pressAction: {
          id: 'default',
          launchActivity: 'default',
        },
        fullScreenAction: {
          id: 'default',
        },
      },
    },
    trigger,
  );
};
