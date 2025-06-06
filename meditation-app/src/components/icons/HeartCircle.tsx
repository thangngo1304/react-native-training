import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
const HeartCircle = () => (
  <Svg fill="none" width="55px" height="55px">
    <Rect
      width={55}
      height={55}
      x={55}
      y={55}
      fill="#B6B8BF"
      opacity={0.79}
      rx={27.5}
      transform="rotate(-180 55 55)"
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M35.222 20.921c-1.878-1.99-4.917-1.99-6.795 0l-.148.158a1.068 1.068 0 0 1-1.564 0c-1.633-1.741-4.253-2.186-6.183-.815-2.603 1.861-2.856 5.63-.751 7.861l.925.982 5.607 5.944a1.605 1.605 0 0 0 2.367 0l5.607-5.945.926-.981c1.886-1.99 1.886-5.213.009-7.204Z"
    />
  </Svg>
);
export default HeartCircle;
