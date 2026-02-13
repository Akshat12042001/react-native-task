import React, {Component} from 'react';
import {Animated, Image, View} from 'react-native';
import {ScreenContainer} from '../../components/atoms/index';
import {SharedStyles} from '../../shared';
import styles from './styles';
import {ASSETS} from '../../constants';

class SplashScreen extends Component {
  constructor(props) {
    super(props);
    this.fadeAnim = new Animated.Value(0);
  }

  componentDidMount() {
    Animated.timing(this.fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start(() => {
      if (this.props.onFinish) {
        this.props.onFinish();
      }
    }, 500);
  }

  render() {
    return (
      <ScreenContainer>
        <View style={[SharedStyles.fullFlex, styles.conatiner]}>
          <Animated.View
            style={[styles.iconContainer, {opacity: this.fadeAnim}]}>
            <View style={styles.iconPlaceholder}>
              <Image
                source={ASSETS.IMAGES.CALENDAR_ICON}
                style={styles.iconStyle}
                resizeMode="contain"
              />
            </View>
          </Animated.View>
        </View>
      </ScreenContainer>
    );
  }
}

export default SplashScreen;
