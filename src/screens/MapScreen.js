
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Linking,
  Alert
} from 'react-native';

import { Feather, Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import MapSurface from './MapSurface';

const CENTER = {
  latitude: 16.0544,
  longitude: 108.2022,
  latitudeDelta: 0.09,
  longitudeDelta: 0.09
};

const CATEGORIES = {
  Music: ['music', '#8B5CF6'],
  Sports: ['target', '#22C55E'],
  Food: ['coffee', '#F97316'],
  Arts: ['image', '#EC4899']
};

const EVENTS = [
  {
    id: 1,
    title: 'Da Nang Music Festival',
    category: 'Music',
    place: 'Bien Dong Park',
    latitude: 16.0705,
    longitude: 108.2455
  },
  {
    id: 2,
    title: 'Football Festival',
    category: 'Sports',
    place: 'Chi Lang Stadium',
    latitude: 16.0701,
    longitude: 108.2144
  },
  {
    id: 3,
    title: 'Street Food Festival',
    category: 'Food',
    place: 'Dragon Bridge',
    latitude: 16.0611,
    longitude: 108.2277
  },
  {
    id: 4,
    title: 'Art Exhibition',
    category: 'Arts',
    place: 'Da Nang Museum',
    latitude: 16.0748,
    longitude: 108.2231
  }
];

function distance(a, b) {
  const rad = n => n * Math.PI / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
    Math.cos(rad(b.latitude)) *
    Math.sin(dLon / 2) ** 2;

  return 6371 * 2 * Math.asin(
    Math.sqrt(Math.min(1, h))
  );
}

export default function MapScreen({ onBack }) {
  const insets = useSafeAreaInsets();
  const map = useRef(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [position, setPosition] = useState(null);
  const [selected, setSelected] = useState(null);
  const [satellite, setSatellite] = useState(false);
  const [nearby, setNearby] = useState(false);
  const [loading, setLoading] = useState(false);

  const getLocation = async () => {
    try {
      setLoading(true);

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== 'granted') {
        Alert.alert(
          'Location',
          'Please allow location access.'
        );
        return null;
      }

      const result =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced
        });

      const coords = {
        latitude: result.coords.latitude,
        longitude: result.coords.longitude
      };

      setPosition(coords);
      map.current?.focus(coords);

      return coords;
    } catch (error) {
      Alert.alert('Error', 'Cannot get your location.');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const filtered = EVENTS.filter(event => {
    const keyword = search.trim().toLowerCase();

    const matchSearch =
      event.title.toLowerCase().includes(keyword) ||
      event.place.toLowerCase().includes(keyword);

    const matchCategory =
      category === 'All' ||
      event.category === category;

    const matchNearby =
      !nearby ||
      !position ||
      distance(position, event) <= 5;

    return matchSearch && matchCategory && matchNearby;
  }).sort((a, b) => {
    if (!position) return 0;
    return distance(position, a) - distance(position, b);
  });

  const current =
    filtered.find(e => e.id === selected) ||
    filtered[0];

  const selectEvent = event => {
    setSelected(event.id);
    map.current?.focus(event);
  };

  const toggleNearby = async () => {
    if (nearby) {
      setNearby(false);
      return;
    }

    const coords = position || await getLocation();

    if (coords) {
      setNearby(true);
    }
  };

  const openDirections = async event => {
    const url =
      'https://www.google.com/maps/dir/?api=1' +
      '&destination=' +
      event.latitude + ',' + event.longitude;

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Error', 'Cannot open directions.');
    }
  };

  return (
    <View style={s.screen}>

      <MapSurface
        ref={map}
        center={CENTER}
        events={filtered}
        categories={CATEGORIES}
        selected={current?.id}
        position={position}
        satellite={satellite}
        onSelect={selectEvent}
      />

      <View style={[
        s.header,
        { paddingTop: insets.top + 8 }
      ]}>

        <View style={s.searchBox}>
          <TouchableOpacity onPress={onBack}>
            <Ionicons
              name="chevron-back"
              size={22}
              color="#333"
            />
          </TouchableOpacity>

          <TextInput
            style={s.input}
            placeholder="Search events..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />

          <Feather
            name="search"
            size={19}
            color="#5968ff"
          />
        </View>

        <TouchableOpacity
          style={s.locationButton}
          onPress={getLocation}
          disabled={loading}
        >
          <Feather
            name="crosshair"
            size={22}
            color="#5968ff"
          />
        </TouchableOpacity>

      </View>

      <View style={s.filterArea}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.chips}
        >
          {['All', ...Object.keys(CATEGORIES)].map(item => (
            <TouchableOpacity
              key={item}
              onPress={() => setCategory(item)}
              style={[
                s.chip,
                category === item && s.activeChip
              ]}
            >
              <Feather
                name={
                  item === 'All'
                    ? 'grid'
                    : CATEGORIES[item][0]
                }
                size={15}
                color={
                  category === item
                    ? '#fff'
                    : '#5968ff'
                }
              />

              <Text style={[
                s.chipText,
                category === item && s.activeText
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={[
            s.nearby,
            nearby && s.activeChip
          ]}
          onPress={toggleNearby}
        >
          <Feather
            name="map-pin"
            size={15}
            color={nearby ? '#fff' : '#5968ff'}
          />

          <Text style={[
            s.chipText,
            nearby && s.activeText
          ]}>
            Nearby (5 km)
          </Text>
        </TouchableOpacity>
      </View>

      <View style={s.controls}>

        <TouchableOpacity
          style={s.control}
          onPress={() => setSatellite(!satellite)}
        >
          <Feather
            name="layers"
            size={22}
            color={satellite ? '#22C55E' : '#5968ff'}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={s.control}
          onPress={() => map.current?.zoom(0.7)}
        >
          <Feather name="plus" size={22} color="#5968ff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={s.control}
          onPress={() => map.current?.zoom(1.4)}
        >
          <Feather name="minus" size={22} color="#5968ff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={s.control}
          onPress={() => map.current?.reset()}
        >
          <Feather name="home" size={20} color="#5968ff" />
        </TouchableOpacity>

      </View>

      <View style={[
        s.bottom,
        { bottom: insets.bottom + 12 }
      ]}>

        <Text style={s.resultCount}>
          {filtered.length} events found
        </Text>

        {current ? (
          <View style={s.card}>

            <View style={s.cardTop}>

              <View style={[
                s.eventIcon,
                {
                  backgroundColor:
                    CATEGORIES[current.category][1]
                }
              ]}>
                <Feather
                  name={CATEGORIES[current.category][0]}
                  size={27}
                  color="#fff"
                />
              </View>

              <View style={s.eventInfo}>
                <Text style={s.category}>
                  {current.category}
                </Text>

                <Text style={s.title}>
                  {current.title}
                </Text>

                <Text style={s.address}>
                  {current.place}
                </Text>

                {position && (
                  <Text style={s.distance}>
                    {distance(position, current).toFixed(2)} km away
                  </Text>
                )}
              </View>

            </View>

            <TouchableOpacity
              style={s.direction}
              onPress={() => openDirections(current)}
            >
              <Feather
                name="navigation"
                size={17}
                color="#fff"
              />

              <Text style={s.directionText}>
                Get Directions
              </Text>
            </TouchableOpacity>

          </View>
        ) : (
          <View style={s.card}>
            <Text style={s.empty}>
              No events found.
            </Text>
          </View>
        )}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.eventList}
        >
          {filtered.map(event => (
            <TouchableOpacity
              key={event.id}
              style={[
                s.eventItem,
                current?.id === event.id &&
                  s.activeEvent
              ]}
              onPress={() => selectEvent(event)}
            >
              <Text
                numberOfLines={1}
                style={s.eventItemText}
              >
                {event.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10
  },
  searchBox: {
    flex: 1,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
    elevation: 5
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#333'
  },
  locationButton: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5
  },
  filterArea: {
    marginTop: 12
  },
  chips: {
    paddingHorizontal: 14,
    gap: 8
  },
  chip: {
    backgroundColor: '#fff',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    elevation: 3
  },
  activeChip: {
    backgroundColor: '#5968ff'
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333'
  },
  activeText: {
    color: '#fff'
  },
  nearby: {
    alignSelf: 'flex-start',
    marginLeft: 14,
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  controls: {
    position: 'absolute',
    right: 14,
    top: '32%',
    gap: 10
  },
  control: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 5
  },
  bottom: {
    position: 'absolute',
    left: 14,
    right: 14
  },
  resultCount: {
    alignSelf: 'flex-start',
    backgroundColor: '#5968ff',
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 15,
    marginBottom: 8
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  eventIcon: {
    width: 65,
    height: 65,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },
  eventInfo: {
    flex: 1
  },
  category: {
    color: '#5968ff',
    fontSize: 12,
    fontWeight: '600'
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginVertical: 4
  },
  address: {
    fontSize: 13,
    color: '#777'
  },
  distance: {
    color: '#16A34A',
    fontSize: 12,
    marginTop: 5
  },
  direction: {
    backgroundColor: '#5968ff',
    borderRadius: 12,
    padding: 13,
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },
  directionText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  empty: {
    textAlign: 'center',
    color: '#777'
  },
  eventList: {
    gap: 8,
    paddingTop: 10
  },
  eventItem: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    maxWidth: 180
  },
  activeEvent: {
    borderWidth: 2,
    borderColor: '#5968ff'
  },
  eventItemText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333'
  }
});
