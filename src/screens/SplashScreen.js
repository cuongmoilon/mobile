import React, { useEffect, useRef } from 'react';

import {
  Animated,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

export default function SplashScreen({ onFinish }) {
  // =====================================
  // ANIMATION VALUES
  // =====================================

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const scale = useRef(
    new Animated.Value(0.84)
  ).current;

  // =====================================
  // SPLASH ANIMATION
  // =====================================

  useEffect(() => {
    // Logo xuất hiện
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        tension: 45,
        useNativeDriver: true,
      }),
    ]).start();

    // Sau 2.2 giây chuyển sang màn hình tiếp theo
    const timeout = setTimeout(() => {
      if (onFinish) {
        onFinish();
      }
    }, 2200);

    return () => {
      clearTimeout(timeout);
    };
  }, [onFinish, opacity, scale]);

  // =====================================
  // UI
  // =====================================

  return (
    <View style={styles.container}>

      <StatusBar style="dark" />

      {/* Glow phía trên bên phải */}
      <View style={styles.glowTop} />

      {/* Glow phía dưới bên trái */}
      <View style={styles.glowBottom} />

      {/* =================================
          LOGO
      ================================= */}

      <Animated.View
        style={[
          styles.brand,
          {
            opacity: opacity,
            transform: [
              {
                scale: scale,
              },
            ],
          },
        ]}
      >

        {/* Logo icon */}

        <View style={styles.mark}>

          <View style={styles.markArc} />

          <View style={styles.markDot} />

        </View>

        {/* Logo text */}

        <Text style={styles.brandText}>

          <Text style={styles.brandBlue}>
            Event
          </Text>

          <Text style={styles.brandCyan}>
            Hub
          </Text>

        </Text>

      </Animated.View>

    </View>
  );
}

// ========================================
// STYLES
// ========================================

const styles = StyleSheet.create({

  // =====================================
  // CONTAINER
  // =====================================

  container: {
    flex: 1,

    backgroundColor: '#FFFFFF',

    alignItems: 'center',

    justifyContent: 'center',

    overflow: 'hidden',
  },

  // =====================================
  // TOP GLOW
  // =====================================

  glowTop: {
    position: 'absolute',

    width: 260,

    height: 260,

    borderRadius: 130,

    backgroundColor: '#FFF1F7',

    top: -120,

    right: -90,

    opacity: 0.8,
  },

  // =====================================
  // BOTTOM GLOW
  // =====================================

  glowBottom: {
    position: 'absolute',

    width: 280,

    height: 280,

    borderRadius: 140,

    backgroundColor: '#EEF0FF',

    bottom: -145,

    left: -110,

    opacity: 0.9,
  },

  // =====================================
  // BRAND
  // =====================================

  brand: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  // =====================================
  // LOGO MARK
  // =====================================

  mark: {
    width: 32,

    height: 32,

    marginRight: 5,

    position: 'relative',
  },

  // =====================================
  // LOGO ARC
  // =====================================

  markArc: {
    width: 28,

    height: 28,

    borderRadius: 16,

    borderWidth: 6,

    borderColor: '#5A62FF',

    borderRightColor: '#09DFE1',

    transform: [
      {
        rotate: '-28deg',
      },
    ],
  },

  // =====================================
  // LOGO DOT
  // =====================================

  markDot: {
    position: 'absolute',

    width: 7,

    height: 7,

    borderRadius: 4,

    backgroundColor: '#08DFE1',

    right: 1,

    top: 13,
  },

  // =====================================
  // BRAND TEXT
  // =====================================

  brandText: {
    fontSize: 30,

    fontWeight: '800',

    letterSpacing: -1.2,
  },

  // =====================================
  // BLUE TEXT
  // =====================================

  brandBlue: {
    color: '#5962FF',
  },

  // =====================================
  // CYAN TEXT
  // =====================================

  brandCyan: {
    color: '#08DFE1',
  },

});