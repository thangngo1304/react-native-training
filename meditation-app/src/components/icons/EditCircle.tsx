import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
const EditCircle = () => (
  <Svg fill="none" width="55px" height="55px">
    <Rect
      width={55}
      height={55}
      x={55}
      y={55}
      fill="#03174C"
      opacity={0.5}
      rx={27.5}
      transform="rotate(-180 55 55)"
    />
    <Path
      stroke="#E6E7F2"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="m34.5 17.5-2.715-1.231M18.5 30.75v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4h-18ZM32.648 13 27 25.5l1 3 2.658-1.347 6-12.5L32.648 13Z"
    />
  </Svg>
);
export default EditCircle;
