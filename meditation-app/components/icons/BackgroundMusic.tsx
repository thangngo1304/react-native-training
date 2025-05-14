import * as React from "react";
import Svg, {
  Path,
  Circle,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";
const BackgroundMusic = () => (
  <Svg fill="none">
    <Path
      fill="url(#a)"
      d="M49.284 900.224c1.73 6.23 6.52 30.06 10.32 59.37 3.12 24.16-15.64 45.576-39.99 45.576h-13.9c-22.34 0-40.43-18.156-40.33-40.496.5-113.68 3.76-286.59 14.19-301.24 8.72-12.24 18.35-37.27 24.89-56.7 7.78-23.09 21.38-43.85 39.76-59.84.55-.48 1.1-.95 1.64-1.4 11.64-9.8 25.76-16.22 40.75-18.82 120.06-20.8 150.66 64.14 150.76 112.37 0 .86.03 1.72.08 2.58 1.41 27.62-17.99 87.43-107.62 116.03-91.06 29.04-91.65 107.15-80.55 142.57Z"
    />
    <Path
      fill="url(#b)"
      d="M343.1 75.22c-1.73-6.23-6.52-30.06-10.32-59.37-3.12-24.16 15.64-45.58 39.99-45.58h13.9c22.34 0 40.43 18.16 40.33 40.5-.5 113.681-3.76 286.591-14.19 301.241-8.72 12.24-18.35 37.27-24.89 56.7-7.78 23.09-21.38 43.85-39.76 59.84-.55.48-1.1.95-1.64 1.4-11.64 9.8-25.76 16.22-40.75 18.82-120.06 20.8-150.66-64.14-150.76-112.37 0-.86-.03-1.72-.08-2.58-1.41-27.62 17.99-87.43 107.62-116.03 91.06-29.04 91.65-107.15 80.55-142.57Z"
    />
    <Circle cx={78.954} cy={66.954} r={104.953} fill="url(#c)" />
    <Circle
      cx={367.629}
      cy={799.6}
      r={104.953}
      fill="url(#d)"
      transform="rotate(70.946 367.629 799.6)"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={199.254}
        x2={-531.058}
        y1={540.485}
        y2={1597.41}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#F2EDE4" />
        <Stop offset={1} stopColor="#FAF7F2" stopOpacity={0} />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={181.519}
        x2={579.362}
        y1={399.834}
        y2={-124.8}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#F2EDE4" />
        <Stop offset={1} stopColor="#F2EDE4" stopOpacity={0} />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={183.907}
        x2={55.189}
        y1={114.215}
        y2={52.176}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#F3EDE4" />
        <Stop offset={1} stopColor="#F3EDE4" stopOpacity={0} />
      </LinearGradient>
      <LinearGradient
        id="d"
        x1={372.849}
        x2={314.008}
        y1={909.742}
        y2={781.08}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#F3EDE4" />
        <Stop offset={1} stopColor="#F3EDE4" stopOpacity={0} />
      </LinearGradient>
    </Defs>
  </Svg>
);
export default BackgroundMusic;
