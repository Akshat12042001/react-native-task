import {Dimensions} from 'react-native';

export enum FONTS {
  regular = 'System',
}

const {height, width} = Dimensions.get('window');

export const COLORS = {
  PRIMARY: '#0FF',
  BLUE:"#1a1a2e",
  WHITE:"white",
  GREY:"grey",
  BLACK:"black",
  GREY_LIGHT:"rgba(119, 111, 111, 0.9)",
  BLACK_LIGHT:"rgba(0,0,0,0.5)"
};

export const FONT_SIZE = {
  SM: 12,
  MD: 16,
  LG: 20,
};

export const SCREEN_PADDING = 20;

export const SCREEN = {
  HEIGHT: height,
  WIDTH: width,
};
