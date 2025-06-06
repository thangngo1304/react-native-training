import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
const DownloadCircleIcon = () => (
  <Svg width="55px" height="55px" fill="none">
    <Rect
      width={55}
      height={55}
      x={55}
      y={55}
      fill="#C4C5CA"
      rx={27.5}
      transform="rotate(-180 55 55)"
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="m32.5 24.75-5 5-5-5m5 3.8v-10.3m-9 12.5v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4h-18Z"
    />
  </Svg>
);
export default DownloadCircleIcon;
