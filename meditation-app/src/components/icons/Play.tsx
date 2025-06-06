import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

type TPlayIconProps = {
  color?: string;
};

const PlayIcon = ({ color = '#3F414E' }: TPlayIconProps) => (
  <Svg fill="none" width="12px" height="12px">
    <Path
      fill={color}
      d="M10.664 4.574 3.006.222C1.892-.409.5.382.5 1.644v8.709c0 1.268 1.392 2.059 2.506 1.422l7.658-4.352a1.632 1.632 0 0 0 0-2.85Z"
    />
  </Svg>
);
export default PlayIcon;
