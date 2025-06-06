import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
const PlayLightIcon = () => (
  <Svg fill="none" width="42px" height="42px">
    <Circle cx={20} cy={20.661} r={19.5} stroke="#A1A4B2" />
    <Path
      fill="#A1A4B2"
      stroke="#A1A4B2"
      d="M15.5 16.305c0-.864.965-1.437 1.76-.987l7.656 4.35c.731.419.774 1.408.138 1.891l-.136.09h-.001l-7.657 4.352h-.002c-.792.453-1.758-.116-1.758-.988v-8.708Z"
    />
  </Svg>
);
export default PlayLightIcon;
