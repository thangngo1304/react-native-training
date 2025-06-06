import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
const BackIcon = () => (
  <Svg fill="none" width="55px" height="55px">
    <Rect
      width={54}
      height={54}
      x={54.5}
      y={54.5}
      stroke="#EBEAEC"
      rx={27}
      transform="rotate(-180 54.5 54.5)"
    />
    <Path
      fill="#3F414E"
      d="M36.85 28.5H21.572l6.411 6.589L26.61 36.5l-8.23-8.433a.806.806 0 0 1 0-1.123l8.23-8.444 1.375 1.411-6.411 6.589h15.276v2Z"
    />
  </Svg>
);
export default BackIcon;
