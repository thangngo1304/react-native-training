import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
const PlayActiveIcon = () => (
  <Svg width="42px" height="42px" fill="none">
    <Circle cx={20} cy={20.661} r={20} fill="#8E97FD" />
    <Path
      fill="#F6F1FB"
      d="m25.164 19.234-7.658-4.351c-1.114-.631-2.506.16-2.506 1.422v8.709c0 1.268 1.392 2.059 2.506 1.422l7.658-4.352a1.632 1.632 0 0 0 0-2.85Z"
    />
  </Svg>
);
export default PlayActiveIcon;
