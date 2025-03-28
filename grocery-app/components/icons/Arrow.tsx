import * as React from 'react';
import Svg, { Mask, Path, G } from 'react-native-svg';

export const ArrowIcon = () => (
  <Svg fill="none" width={24} height={24}>
    <Mask
      id="a"
      width={24}
      height={24}
      x={0}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: 'luminance',
      }}>
      <Path fill="#fff" d="M0 0h24v24H0z" />
    </Mask>
    <G mask="url(#a)">
      <Path
        fill="#fff"
        d="m6.828 10.707 5.293-5.293L10.707 4 3 11.707l7.707 7.707L12.121 18l-5.293-5.293h14.586v-2H6.828Z"
      />
    </G>
  </Svg>
);
