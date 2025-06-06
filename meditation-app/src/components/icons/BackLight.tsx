import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';

const BackLightIcon = () => (
  <Svg fill="none">
    <Rect
      width={55}
      height={55}
      x={55}
      y={55}
      fill="#F2F2F2"
      rx={27.5}
      transform="rotate(-180 55 55)"
    />
    <Path
      fill="#3F414E"
      d="M36.85 28.5H21.572l6.411 6.589L26.61 36.5l-8.23-8.433a.806.806 0 0 1 0-1.123l8.23-8.444 1.375 1.411-6.411 6.589h15.276v2Z"
    />
  </Svg>
);
export default BackLightIcon;
