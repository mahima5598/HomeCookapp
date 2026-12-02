import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

export function DishArt({ kind = 'curry', size = 180 }: { kind?: 'curry' | 'salad' | 'pasta'; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 240 240" accessibilityLabel={`Illustration of a ${kind} dish`} role="img">
      <Ellipse cx="122" cy="197" rx="91" ry="15" fill="#243E3320" />
      <Circle cx="120" cy="115" r="95" fill="#FFF9EC" />
      <Circle cx="120" cy="115" r="81" fill="#E0DACB" />
      <Circle cx="120" cy="115" r="75" fill={kind === 'curry' ? '#7A9147' : kind === 'pasta' ? '#EBC679' : '#BBC976'} />
      {kind === 'curry' ? (
        <G>
          <Path d="M66 89 Q120 47 168 91 M70 133 Q123 176 174 124" stroke="#E4D9A5" strokeWidth="7" fill="none" />
          <Rect x="87" y="77" width="27" height="25" rx="5" fill="#F9E8B6" transform="rotate(18 100 90)" />
          <Rect x="131" y="106" width="28" height="28" rx="5" fill="#FFF0C4" transform="rotate(-12 145 120)" />
          <Rect x="88" y="133" width="26" height="24" rx="5" fill="#F9E8B6" transform="rotate(-20 100 145)" />
        </G>
      ) : kind === 'pasta' ? (
        <G stroke="#FFF0B7" strokeWidth="9" strokeLinecap="round" fill="none">
          <Path d="M80 80 Q160 45 158 111 Q155 156 82 133 Q54 120 98 99 Q170 78 149 146" />
          <Path d="M74 113 Q64 164 129 164 Q182 160 173 101 M93 72 Q134 100 104 146" />
        </G>
      ) : (
        <G>
          <Path d="M68 97 Q95 45 119 95 Q98 125 68 97 M127 73 Q180 65 170 113 Q137 127 127 73 M81 135 Q121 114 130 158 Q95 184 81 135" fill="#547B43" />
          {[75, 96, 123, 148, 163].map((x, i) => <Circle key={x} cx={x} cy={105 + (i % 3) * 18} r="7" fill="#EFD798" />)}
        </G>
      )}
      <Circle cx="160" cy="80" r="12" fill="#CF6048" />
      <Circle cx="72" cy="120" r="10" fill="#DF7356" />
      <Path d="M119 107 Q101 79 125 80 Q149 85 119 107 M119 107 Q151 88 146 111 Q136 129 119 107" fill="#315F3B" />
      <Path d="M195 38 Q219 49 207 67 Q196 53 195 38 M188 60 Q167 62 174 82 Q190 80 188 60" fill="#71916B" />
      <Circle cx="38" cy="171" r="4" fill="#C77B45" />
      <Circle cx="202" cy="164" r="3" fill="#C77B45" />
    </Svg>
  );
}
