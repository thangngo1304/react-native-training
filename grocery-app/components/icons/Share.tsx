import * as React from 'react';
import Svg, { Mask, Path, G } from 'react-native-svg';
export const ShareIcon = () => (
  <Svg fill="none" width={24} height={24}>
    <Mask
      id="a"
      width={24}
      height={24}
      x={0}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "luminance",
      }}>
      <Path fill="#fff" d="M0 0h24v24H0z" />
    </Mask>
    <G mask="url(#a)">
      <Path
        fill="#fff"
        d="M19.5 17c0 1.66-1.34 3-3 3s-3-1.34-3-3c0-.24.03-.46.09-.69l-4.38-2.3c-.55.61-1.33.99-2.21.99-1.66 0-3-1.34-3-3s1.34-3 3-3c.88 0 1.66.39 2.21.99l4.38-2.3c-.06-.23-.09-.45-.09-.69 0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3c-.88 0-1.66-.39-2.21-.99l-4.38 2.3c.121.452.121.928 0 1.38l4.38 2.3c.55-.61 1.33-.99 2.21-.99 1.66 0 3 1.34 3 3Z"
      />
    </G>
  </Svg>
);
