import * as React from "react";
import Svg, { Path } from "react-native-svg";

const HeartIcon = () => (
  <Svg fill="none" width="20px" height="20px">
    <Path
      fill="#FF84A2"
      stroke="#FF84A2"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.85 3.179c-1.877-1.99-4.916-1.99-6.794 0l-.148.157a1.068 1.068 0 0 1-1.564 0c-1.633-1.74-4.253-2.185-6.183-.815C.558 4.383.305 8.151 2.41 10.383l.926.981 5.607 5.944a1.605 1.605 0 0 0 2.366 0l5.607-5.944.926-.981c1.887-1.991 1.887-5.213.009-7.204Z"
    />
  </Svg>
);
export default HeartIcon;
