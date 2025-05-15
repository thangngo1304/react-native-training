import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

const HeadPhoneIcon = () => (
  <Svg fill="none" width="20px" height="20px">
    <G fill="#7FD2F2" clipPath="url(#a)">
      <Path d="M20.941 11.333v3a2.5 2.5 0 0 1-2.5 2.5h-2c-.28 0-.5-.23-.5-.5v-7c0-.28.22-.5.5-.5h.5v-.01h1v.01h.5a2.5 2.5 0 0 1 2.5 2.5ZM5.941 9.333v7c0 .27-.22.5-.5.5h-2a2.5 2.5 0 0 1-2.5-2.5v-3a2.5 2.5 0 0 1 2.5-2.5h.5v-.01h1v.01h.5c.28 0 .5.21.5.5Z" />
      <Path
        stroke="#7FD2F2"
        strokeMiterlimit={10}
        strokeWidth={0.25}
        d="M17.941 7.813v1.01h-1v-1.01c0-3.31-2.69-6-6-6s-6 2.69-6 6v1.01h-1v-1.01c0-3.86 3.13-7 7-7s7 3.14 7 7Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M.941.683h20v16.15h-20z" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default HeadPhoneIcon;
