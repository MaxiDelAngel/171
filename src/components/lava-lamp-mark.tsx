import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, {
  ClipPath,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Rect,
  Stop,
  SvgProps,
} from 'react-native-svg';

const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);

export function LavaLampMark(props: SvgProps) {
  const upperBlob = useRef(new Animated.Value(0)).current;
  const lowerBlob = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0.58)).current;

  useEffect(() => {
    const upperAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(upperBlob, {
          toValue: 1,
          duration: 1450,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
        Animated.timing(upperBlob, {
          toValue: 0,
          duration: 1450,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
      ]),
    );

    const lowerAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(lowerBlob, {
          toValue: 1,
          duration: 1900,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
        Animated.timing(lowerBlob, {
          toValue: 0,
          duration: 1900,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
      ]),
    );

    const glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, {
          toValue: 0.82,
          duration: 1000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false,
        }),
        Animated.timing(glow, {
          toValue: 0.58,
          duration: 1000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false,
        }),
      ]),
    );

    upperAnimation.start();
    lowerAnimation.start();
    glowAnimation.start();

    return () => {
      upperAnimation.stop();
      lowerAnimation.stop();
      glowAnimation.stop();
    };
  }, [glow, lowerBlob, upperBlob]);

  const upperY = upperBlob.interpolate({
    inputRange: [0, 1],
    outputRange: [126, 103],
  });
  const upperRadius = upperBlob.interpolate({
    inputRange: [0, 1],
    outputRange: [17, 22],
  });
  const lowerY = lowerBlob.interpolate({
    inputRange: [0, 1],
    outputRange: [169, 151],
  });
  const lowerRadius = lowerBlob.interpolate({
    inputRange: [0, 1],
    outputRange: [22, 17],
  });

  return (
    <Svg viewBox="0 0 160 240" {...props}>
      <Defs>
        <LinearGradient id="lampMetal" x1="0" x2="1" y1="0" y2="1">
          <Stop offset="0" stopColor="#E1E1E1" />
          <Stop offset="0.48" stopColor="#929292" />
          <Stop offset="1" stopColor="#484848" />
        </LinearGradient>
        <LinearGradient id="lampGlass" x1="0" x2="1" y1="0" y2="1">
          <Stop offset="0" stopColor="#252525" />
          <Stop offset="1" stopColor="#080808" />
        </LinearGradient>
        <ClipPath id="glassClip">
          <Path d="M50 51h60l16 125c2 15-7 24-22 24H56c-15 0-24-9-22-24L50 51Z" />
        </ClipPath>
      </Defs>

      <Ellipse cx="80" cy="223" rx="49" ry="7" fill="#050505" opacity="0.45" />
      <Path
        d="M50 51h60l16 125c2 15-7 24-22 24H56c-15 0-24-9-22-24L50 51Z"
        fill="url(#lampGlass)"
        stroke="#8F8F8F"
        strokeWidth="4"
      />
      <Rect
        x="33"
        y="49"
        width="94"
        height="151"
        clipPath="url(#glassClip)"
        fill="#111111"
      />
      <AnimatedEllipse
        cx="73"
        cy={upperY}
        rx={upperRadius}
        ry="25"
        fill="#C3C3C3"
        opacity={glow}
        clipPath="url(#glassClip)"
      />
      <AnimatedEllipse
        cx="96"
        cy={lowerY}
        rx={lowerRadius}
        ry="27"
        fill="#686868"
        opacity="0.9"
        clipPath="url(#glassClip)"
      />
      <Ellipse
        cx="91"
        cy="80"
        rx="11"
        ry="15"
        fill="#E5E5E5"
        clipPath="url(#glassClip)"
      />
      <Ellipse
        cx="63"
        cy="161"
        rx="8"
        ry="10"
        fill="#A7A7A7"
        opacity="0.85"
        clipPath="url(#glassClip)"
      />
      <Path
        d="M59 61 46 174c-1 9 3 15 9 18"
        fill="none"
        stroke="#FFFFFF"
        strokeLinecap="round"
        strokeWidth="5"
        opacity="0.14"
      />
      <Path
        d="M48 50 57 22h46l9 28H48Z"
        fill="url(#lampMetal)"
        stroke="#929292"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <Path
        d="M47 199h66l13 22H34l13-22Z"
        fill="url(#lampMetal)"
        stroke="#929292"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <Path
        d="M35 221h90"
        stroke="#BDBDBD"
        strokeLinecap="round"
        strokeWidth="6"
      />
    </Svg>
  );
}
