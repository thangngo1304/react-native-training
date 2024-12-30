import { colors } from '@/themes';
import * as React from 'react';
import Svg, { G, Mask, Path } from 'react-native-svg';

type TSearchIcon = {
  color: string;
};

export const SearchIcon = ({ color }: TSearchIcon) => (
  <Svg fill="none">
    <G opacity={color === colors.black2 ? 0.4 : 1}>
      <Mask
        id="a"
        width={24}
        height={24}
        x={0}
        y={0}
        maskUnits="userSpaceOnUse"
        style={{
          maskType: 'luminance',
        }}
      >
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </Mask>
      <G fill={color} mask="url(#a)">
        <Path
          fillRule="evenodd"
          d="M3 11.111a8.111 8.111 0 1 1 16.222 0 8.111 8.111 0 0 1-16.222 0Zm14.222 0a6.111 6.111 0 1 0-12.222 0 6.111 6.111 0 0 0 12.222 0Z"
          clipRule="evenodd"
        />
        <Path d="M20.707 20.707a1 1 0 0 1-1.414 0l-3.867-3.867a1 1 0 0 1 1.414-1.414l3.867 3.867a1 1 0 0 1 0 1.414Z" />
      </G>
    </G>
  </Svg>
);
