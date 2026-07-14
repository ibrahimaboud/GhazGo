import Svg, { Path, Rect, Circle } from 'react-native-svg';

type IconProps = {
  color: string;
};

export function HomeIcon({ color }: IconProps) {
  return (
    <Svg width={22} height={20} viewBox="0 0 22 20">
      <Path
        d="M2 9L11 2l9 7M4.5 8.5V18h13V8.5"
        stroke={color}
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function OrdersIcon({ color }: IconProps) {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20">
      <Path d="M3 4h14M3 10h14M3 16h9" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function WalletIcon({ color }: IconProps) {
  return (
    <Svg width={22} height={18} viewBox="0 0 22 18">
      <Rect x={1} y={1} width={20} height={16} rx={4} stroke={color} strokeWidth={2} fill="none" />
      <Path d="M1 6h20" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function ProfileIcon({ color }: IconProps) {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20">
      <Circle cx={10} cy={6} r={4} stroke={color} strokeWidth={2} fill="none" />
      <Path
        d="M2 19c1.5-4 4.5-6 8-6s6.5 2 8 6"
        stroke={color}
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ChevronDownIcon({ color }: IconProps) {
  return (
    <Svg width={10} height={6} viewBox="0 0 10 6">
      <Path d="M1 1l4 4 4-4" stroke={color} strokeWidth={1.8} fill="none" strokeLinecap="round" />
    </Svg>
  );
}
