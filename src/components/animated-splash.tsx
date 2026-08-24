import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { LavaLampMark } from '@/components/lava-lamp-mark';

type AnimatedSplashProps = {
  onFinish: () => void;
};

export function AnimatedSplash({ onFinish }: AnimatedSplashProps) {
  const overlayOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const exit = Animated.sequence([
      Animated.delay(2050),
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 350,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
    ]);

    exit.start(({ finished }) => {
      if (finished) onFinish();
    });

    return () => exit.stop();
  }, [onFinish, overlayOpacity]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.container, { opacity: overlayOpacity }]}
    >
      <LinearGradient
        colors={['#292929', '#151515', '#080808']}
        locations={[0, 0.56, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.lamp}>
        <LavaLampMark
          accessibilityLabel="Lámpara de lava animada"
          height="100%"
          width="100%"
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    zIndex: 1000,
  },
  lamp: {
    width: 190,
    height: 285,
  },
});
