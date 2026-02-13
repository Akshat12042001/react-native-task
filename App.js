import React, {useCallback, useState} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import AppNavigator from './src/navigation';
import {getStore, getPersistor} from './src/redux/index';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {StyledText} from './src/components/atoms';
import STRINGS from './src/constants/strings';
import {SplashScreen} from './src/screens/index';

const App = () => {
  const store = getStore();
  const persistor = getPersistor();
  const [showSplash, setShowSplash] = useState(true);

  const onBeforeLift = () => {};

  const onFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <PersistGate
          loading={<StyledText>{STRINGS.LOADING}</StyledText>}
          persistor={persistor}
          onBeforeLift={onBeforeLift}>
          {!!showSplash ? (
            <SplashScreen onFinish={onFinish} />
          ) : (
            <AppNavigator />
          )}
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
};

export default App;
