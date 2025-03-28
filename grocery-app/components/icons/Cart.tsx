import * as React from 'react';
import Svg, { G, Mask, Path, Defs, ClipPath } from 'react-native-svg';

export const CartIcon = React.forwardRef((props, ref) => (
  <Svg ref={ref} fill="none" {...props}>
    <G clipPath="url(#a)">
      <Mask
        id="b"
        width={24}
        height={24}
        x={0}
        y={0}
        maskUnits="userSpaceOnUse"
        style={{
          maskType: 'luminance',
        }}
      >
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </Mask>
      <G mask="url(#b)">
        <Mask
          id="c"
          width={24}
          height={24}
          x={0}
          y={0}
          maskUnits="userSpaceOnUse"
          style={{
            maskType: 'luminance',
          }}
        >
          <Path fill="#fff" d="M0 0h24v24H0z" />
        </Mask>
        <G mask="url(#c)">
          <Path
            fill="#fff"
            fillRule="evenodd"
            d="m5.597 5.375 2.263 11.04c.061.235.194.433.398.594.205.16.418.241.64.241h10.146c.235 0 .455-.08.659-.241.204-.161.337-.359.399-.594l1.817-6.995c.124-.445.105-.835-.055-1.169-.161-.334-.408-.501-.742-.501L7.97 5.468l-.334-1.652a1.101 1.101 0 0 0-.399-.575A1.02 1.02 0 0 0 6.598 3h-2.41c-.335 0-.616.114-.845.343A1.137 1.137 0 0 0 3 4.178c0 .328.117.61.352.844.235.235.514.353.835.353h1.41Zm9.793 13.582c-.346.346-.519.767-.519 1.262 0 .494.173.915.52 1.261.346.347.766.52 1.26.52.495 0 .916-.173 1.262-.52.346-.346.52-.767.52-1.261 0-.495-.174-.916-.52-1.262a1.717 1.717 0 0 0-1.261-.52c-.495 0-.915.174-1.262.52Zm-5.935 0c-.346.346-.52.767-.52 1.262 0 .494.174.915.52 1.261.346.347.767.52 1.261.52.495 0 .915-.173 1.261-.52.347-.346.52-.767.52-1.261 0-.495-.173-.916-.52-1.262a1.717 1.717 0 0 0-1.26-.52c-.495 0-.916.174-1.262.52Z"
            clipRule="evenodd"
          />
        </G>
      </G>
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
));
