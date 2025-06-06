import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

type TProfileIconProps = {
  color: string;
};

const ProfileIcon = ({ color = '#A0A3B1' }: TProfileIconProps) => (
  <Svg fill="none" width="23px" height="23px">
    <Path
      fill={color}
      stroke={color}
      strokeWidth={0.2}
      d="M10.23.9a5.41 5.41 0 0 1 5.41 5.404 5.418 5.418 0 0 1-5.41 5.412 5.41 5.41 0 0 1-5.406-5.404A5.411 5.411 0 0 1 10.23.9Zm0 1.641a3.77 3.77 0 0 0-3.765 3.763 3.775 3.775 0 0 0 3.766 3.763 3.775 3.775 0 0 0 3.765-3.763 3.77 3.77 0 0 0-3.765-3.763Z"
    />
    <Path
      fill={color}
      d="M15.254 24H5.207C2.607 24 .5 21.623.5 18.692c0-2.93 2.117-5.307 4.707-5.307h10.047c2.6 0 4.708 2.386 4.708 5.307 0 2.922-2.108 5.308-4.708 5.308ZM5.207 15.365c-1.624 0-2.95 1.495-2.95 3.327 0 1.832 1.326 3.328 2.95 3.328h10.047c1.625 0 2.951-1.496 2.951-3.328 0-1.832-1.326-3.327-2.95-3.327H5.206Z"
    />
  </Svg>
);
export default ProfileIcon;
