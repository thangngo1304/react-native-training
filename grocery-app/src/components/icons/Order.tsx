import { colors } from '@/themes';
import * as React from 'react';
import Svg, { G, Mask, Path, Defs, ClipPath } from 'react-native-svg';

type TOrderIconProps = {
  color: string;
};

export const OrderIcon = ({ color }: TOrderIconProps) => (
  <Svg fill="none">
    <G clipPath="url(#a)" opacity={color === colors.black2 ? 0.4 : 1}>
      <Mask
        id="b"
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
      <G mask="url(#b)">
        <Path
          fill={color}
          fillRule="evenodd"
          d="M17 2a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h10ZM7.293 9.293A1 1 0 0 0 8 11h8a1 1 0 0 0 0-2H8a1 1 0 0 0-.707.293Zm0 8A1 1 0 0 0 8 19h5a1 1 0 0 0 0-2H8a1 1 0 0 0-.707.293Zm0-12A1 1 0 0 0 8 7h8a1 1 0 1 0 0-2H8a1 1 0 0 0-.707.293Zm0 8A1 1 0 0 0 8 15h8a1 1 0 0 0 0-2H8a1 1 0 0 0-.707.293Z"
          clipRule="evenodd"
        />
      </G>
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
