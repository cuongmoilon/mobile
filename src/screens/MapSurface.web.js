import React, {
  forwardRef,
  useImperativeHandle
} from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default forwardRef(function MapSurface(props, ref) {

  useImperativeHandle(ref, () => ({
    focus: () => {},
    reset: () => {},
    zoom: () => {}
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        EventHub Map
      </Text>

      <Text style={styles.subtitle}>
        Open on mobile to explore the interactive map.
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#E8EAF6',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#5968ff'
  },
  subtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 8
  }
});