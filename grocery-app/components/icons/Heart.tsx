import * as React from 'react';
import Svg, { Mask, Path, G } from 'react-native-svg';

export const HeartIcon = () => (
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
      <Mask
        id="b"
        width={23}
        height={23}
        x={1}
        y={0}
        maskUnits="userSpaceOnUse"
        style={{
          maskType: 'luminance',
        }}>
        <Path fill="#fff" d="M1 0h23v23H1z" />
      </Mask>
      <G mask="url(#b)">
        <Path
          fill="#fff"
          fillRule="evenodd"
          d="M20.453 4.51a5.96 5.96 0 0 0-4.187-1.703A6 6 0 0 0 12.5 4.136a5.999 5.999 0 0 0-3.767-1.327A5.96 5.96 0 0 0 4.547 4.51a5.805 5.805 0 0 0-1.75 4.149c0 .748.153 1.527.456 2.32.254.663.618 1.35 1.082 2.044.737 1.098 1.75 2.244 3.008 3.405a33.618 33.618 0 0 0 4.236 3.308l.532.342c.236.15.54.15.775 0l.533-.342a34.047 34.047 0 0 0 4.236-3.308c1.258-1.161 2.27-2.307 3.007-3.405.465-.694.831-1.381 1.083-2.044.303-.793.456-1.572.456-2.32a5.718 5.718 0 0 0-.47-2.29 5.839 5.839 0 0 0-1.278-1.859ZM4.503 8.66c0-2.29 1.894-4.144 4.23-4.144 1.642 0 3.066.916 3.767 2.255a4.241 4.241 0 0 1 3.767-2.255c2.336 0 4.23 1.855 4.23 4.144 0 4.519-7.997 9.642-7.997 9.642S4.504 13.178 4.504 8.66Z"
          clipRule="evenodd"
        />
      </G>
    </G>
  </Svg>
);
