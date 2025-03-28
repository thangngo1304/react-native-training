import * as React from 'react';
import Svg, { Mask, Path, G, Circle, Defs, ClipPath } from 'react-native-svg';

export const MoreIcon = () => (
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
    <G fill="#fff" clipPath="url(#b)">
      <Circle cx={12} cy={5} r={2} />
      <Circle cx={12} cy={12} r={2} />
      <Circle cx={12} cy={19} r={2} />
    </G>
    <Defs>
      <ClipPath id="b">
        <Path fill="#fff" d="M10 3h4v18h-4z" />
      </ClipPath>
    </Defs>
  </Svg>
);
