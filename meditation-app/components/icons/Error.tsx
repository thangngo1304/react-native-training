import * as React from "react";
import Svg, { Path } from "react-native-svg";
const ErrorIcon = () => (
  <Svg fill="none" width={13} height={13}>
    <Path
      stroke="#FA6E5A"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      d="m11.239 2.389-9.155 9.154m9.155 0L2.084 2.39"
    />
  </Svg>
);
export default ErrorIcon;
