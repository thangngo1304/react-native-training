import { colors } from '@/themes';
import * as React from 'react';
import Svg, { Mask, Path, G } from 'react-native-svg';

type THomeIconProps = {
  color: string;
};

export const HomeIcon = ({ color }: THomeIconProps) => (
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
        }}>
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </Mask>
      <G mask="url(#a)">
        <Mask
          id="b"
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
        <G mask="url(#b)">
          <Path
            fill={color}
            d="M15 17.065a3 3 0 0 0-6 0v5H4a2 2 0 0 1-2-2V9.197a2 2 0 0 1 .971-1.715l8-4.8a2 2 0 0 1 2.058 0l8 4.8A2 2 0 0 1 22 9.197v10.868a2 2 0 0 1-2 2h-5v-5Z"
          />
        </G>
      </G>
    </G>
  </Svg>
);
