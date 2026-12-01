import React, { forwardRef, useRef, useImperativeHandle } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default forwardRef(function MapSurface({
  center, events, categories, selected,
  position, satellite, onSelect
}, ref) {
  const map = useRef(null);
  const region = useRef(center);

  const move = r => {
    region.current = r;
    map.current?.animateToRegion(r, 350);
  };

  useImperativeHandle(ref, () => ({
    focus: p => move({
      ...region.current,
      latitude: p.latitude,
      longitude: p.longitude
    }),
    reset: () => move(center),
    zoom: f => move({
      ...region.current,
      latitudeDelta: region.current.latitudeDelta * f,
      longitudeDelta: region.current.longitudeDelta * f
    })
  }));

  return (
    <MapView
      ref={map}
      style={StyleSheet.absoluteFill}
      initialRegion={center}
      onRegionChangeComplete={r => {
        region.current = r;
      }}
      mapType={satellite ? 'satellite' : 'standard'}
      showsUserLocation={!!position}
      showsMyLocationButton={false}
    >
      {events.map(e => (
        <Marker
          key={e.id}
          coordinate={{
            latitude: e.latitude,
            longitude: e.longitude
          }}
          title={e.title}
          description={e.place}
          pinColor={selected === e.id
            ? '#5968ff'
            : categories[e.category]?.[1] || '#5968ff'}
          onPress={() => onSelect(e)}
        />
      ))}
    </MapView>
  );
});