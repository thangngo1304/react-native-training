import { colors } from '@/themes';
import * as React from 'react';
import Svg, { G, Mask, Path, Defs, ClipPath } from 'react-native-svg';

type TProfileIconProps = {
  color: string;
};

export const ProfileIcon = ({ color }: TProfileIconProps) => (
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
        }}>
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </Mask>
      <G mask="url(#b)">
        <Mask
          id="c"
          width={22}
          height={29}
          x={2}
          y={-2}
          maskUnits="userSpaceOnUse"
          style={{
            maskType: 'luminance',
          }}>
          <Path fill="#fff" d="M2-2h22v29H2z" />
        </Mask>
        <G mask="url(#c)">
          <Path
            fill={color}
            fillRule="evenodd"
            d="M18.625 8.625A5.626 5.626 0 0 0 13 3a5.626 5.626 0 0 0-5.625 5.625A5.626 5.626 0 0 0 13 14.25a5.626 5.626 0 0 0 5.625-5.625ZM15.848 15.5a6.808 6.808 0 0 1-5.696 0H8a5 5 0 0 0-5 5v.625C3 22.16 3.84 23 4.875 23h16.25C22.16 23 23 22.16 23 21.125V20.5a5 5 0 0 0-5-5h-2.152Z"
            clipRule="evenodd"
          />
        </G>
      </G>
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
