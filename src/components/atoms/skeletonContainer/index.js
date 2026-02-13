import React from 'react';
import Skeleton from 'react-native-reanimated-skeleton';
import {SCREEN, SCREEN_PADDING} from '../../../constants';

const SkeletonContainer = ({isLoading}) => {
  return (
    <Skeleton
      containerStyle={{flex: 1, marginTop: SCREEN_PADDING}}
      isLoading={isLoading}
      layout={[
        {
          key: 'someId',
          width: SCREEN.WIDTH - 40,
          height: 100,
          flexDirection: 'row',
          justifyContent: 'space-between',
          children: [
            {
              key: 'someOtherId',
              width: SCREEN.WIDTH - SCREEN_PADDING * 2,
              height: 80,
              borderRadius: 10,
            },
          ],
        },
        {
          key: 'someId',
          width: SCREEN.WIDTH - 40,
          height: 100,
          flexDirection: 'row',
          justifyContent: 'space-between',
          children: [
            {
              key: 'someOtherId',
              width: SCREEN.WIDTH / 2 - 30,
              height: 80,
              borderRadius: 10,
            },
            {
              key: 'someOtherId',
              width: SCREEN.WIDTH / 2 - 30,
              height: 80,
              borderRadius: 10,
            },
          ],
        },
        {
          key: 'someId',
          width: SCREEN.WIDTH - 40,
          height: 100,
          flexDirection: 'row',
          justifyContent: 'space-between',
          children: [
            {
              key: 'someOtherId',
              width: SCREEN.WIDTH - SCREEN_PADDING * 2,
              height: 80,
              borderRadius: 10,
            },
          ],
        },
        {
          key: 'someId',
          width: SCREEN.WIDTH - 40,
          height: 100,
          marginBottom: 6,
          flexDirection: 'row',
          justifyContent: 'space-between',
          children: [
            {
              key: 'someOtherId',
              width: SCREEN.WIDTH / 2 - 30,
              height: 80,
              marginBottom: 6,
              borderRadius: 10,
            },
            {
              key: 'someOtherId',
              width: SCREEN.WIDTH / 2 - 30,
              height: 80,
              marginBottom: 6,
              borderRadius: 10,
            },
          ],
        },
      ]}
    />
  );
};

export default SkeletonContainer;
