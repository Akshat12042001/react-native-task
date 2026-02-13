import { AppRegistry } from 'react-native';
import notifee from '@notifee/react-native';
import App from './App';
import { name as appName } from './app.json';

notifee.onBackgroundEvent(() => {
  return Promise.resolve();
});

if (__DEV__) {
  import('./reactotron.config').then(() =>
    console.log('[REACTOTRON] - Configured!'),
  );
}

AppRegistry.registerComponent(appName, () => App);
