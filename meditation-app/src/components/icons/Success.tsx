import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const SuccessIcon = () => (
  <Svg fill="none" width={18} height={13}>
    <Path
      stroke="#6CB28E"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      d="m2.113 6.572 4.971 4.971L16.24 2.39"
    />
  </Svg>
);

export default SuccessIcon;
