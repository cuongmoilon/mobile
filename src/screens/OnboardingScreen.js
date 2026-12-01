import React, { useRef } from 'react';
import { Animated, Dimensions, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width, height } = Dimensions.get('window');

const pages = [
  { title: 'Explore Upcoming and\nNearby Events', type: 'events', accent: '#ff9e59' },
  { title: 'We Have Modern Events\nCalendar Feature', type: 'calendar', accent: '#ff9e59' },
  { title: 'To Look Up More Events or\nActivities Nearby By Map', type: 'map', accent: '#ff9e59' },
];

export default function OnboardingScreen({ onDone }) {
  const [page, setPage] = React.useState(0);
  const transition = useRef(new Animated.Value(1)).current;
  const current = pages[page];

  const changePage = (nextPage) => {
    Animated.sequence([
      Animated.timing(transition, { toValue: 0, duration: 130, useNativeDriver: true }),
      Animated.timing(transition, { toValue: 1, duration: 260, useNativeDriver: true }),
    ]).start();
    setPage(nextPage);
  };

  const next = () => (page === pages.length - 1 ? onDone() : changePage(page + 1));

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.topArea}>
        <View style={styles.phone}>
          <View style={styles.phoneNotch} />
          <View style={styles.phoneHeader}>
          </View>
          <Animated.View style={{ flex: 1, opacity: transition }}>
            <Mockup type={current.type} accent={current.accent} />
          </Animated.View>
        </View>
      </View>
      <View style={styles.panel}>
        <View style={styles.panelHandle} />
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.description}>In publishing and graphic designs, Lorem is a placeholder text commonly</Text>
        <View style={styles.footer}>
          <Pressable onPress={onDone} hitSlop={12}><Text style={styles.skip}>Skip</Text></Pressable>
          <View style={styles.dots}>{pages.map((_, index) => <View key={index} style={[styles.dot, index === page && styles.activeDot]} />)}</View>
          <Pressable onPress={next} hitSlop={12}><Text style={styles.next}>{page === pages.length - 1 ? 'Start' : 'Next'}</Text></Pressable>
        </View>
      </View>
    </View>
  );
}

function Mockup({ type, accent }) {
  if (type === 'calendar') {
    return <View style={styles.mockContent}>
      <Image source={require('../../assets/OnboardingScreen3.png')} style={styles.referenceImage} resizeMode="cover" />
    </View>;
  }

  if (type === 'map') {
    return <View style={styles.mockContent}>
      <Image source={require('../../assets/OnboardingScreen4.png')} style={styles.referenceImage} resizeMode="cover" />
    </View>;
  }

  return <View style={styles.mockContent}>
    <Image source={require('../../assets/OnboardingScreen.png')} style={styles.referenceImage} resizeMode="cover" />
  </View>;
}

function EventBar({ color, label }) { return <View style={[styles.eventBar, { backgroundColor: color }]}><Text style={styles.eventBarText}>{label}</Text></View>; }
function MapPin({ top, left, color, label }) { return <View style={[styles.mapPin, { top, left }]}><Text style={[styles.pinIcon, { backgroundColor: color }]}>●</Text><Text style={styles.pinLabel}>{label}</Text></View>; }
function EventArtwork() {
  return <View style={styles.eventImage}>
  <View style={styles.artYellow} /><View style={styles.artOrange} /><View style={styles.artMint} />
    <View style={styles.artSun}><Text style={styles.artDate}>10</Text><Text style={styles.artMonth}>JUNE</Text></View>
    <View style={styles.artHat} /><View style={styles.artFace}><View style={styles.artEye} /><View style={styles.artMoustache} /></View>
    <View style={styles.artJacket} /><View style={styles.artArm} /><View style={styles.artInstrument} />
    <Text style={styles.artSparkles}>✦</Text><Text style={styles.artBookmark}>♡</Text>
  </View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  topArea: { height: height * 0.655, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden' },
  phone: { width: Math.min(width * 0.66, 255), height: Math.min(height * 0.535, 420), backgroundColor: '#edf2f6', borderRadius: 29, padding: 11, paddingTop: 22, shadowColor: '#aebac8', shadowOpacity: 0.24, shadowRadius: 14, elevation: 5 },
  phoneNotch: { position: 'absolute', top: 10, left: '35%', width: '30%', height: 5, borderRadius: 4, backgroundColor: '#d9e0e7' },
  phoneHeader: { position: 'absolute', left: 18, right: 18, top: 13, flexDirection: 'row', justifyContent: 'space-between', zIndex: 2 },
  tiny: { fontSize: 7, fontWeight: '700', color: '#34404c' },
  mockContent: { flex: 1, backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden', paddingTop: 18 }, referenceImage: { width: '100%', height: '100%' },
  appGradient: { height: 104, backgroundColor: '#5962ff', borderBottomLeftRadius: 19, borderBottomRightRadius: 19, padding: 10 },
  menuIcon: { color: '#fff', fontSize: 10 }, location: { color: '#fff', textAlign: 'center', fontSize: 6, marginTop: -7 }, avatar: { color: '#fff', position: 'absolute', right: 10, top: 12, fontSize: 10 },
  searchLine: { color: '#d9dcff', fontSize: 9, marginTop: 12 }, filter: { backgroundColor: '#747bff', borderRadius: 8, padding: 3, fontSize: 6, marginLeft: 22 }, chips: { flexDirection: 'row', gap: 3, marginTop: 9 }, chip: { backgroundColor: '#ff9d60', color: '#fff', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 3, fontSize: 6 },
  sectionLabel: { fontSize: 8, fontWeight: '700', color: '#424b59', margin: 10, marginBottom: 5 }, seeAll: { float: 'right', fontSize: 6, color: '#9da4ae', fontWeight: '400' }, eventRail: { flexDirection: 'row', gap: 7, marginHorizontal: 9 }, eventCard: { width: 104, borderRadius: 9, backgroundColor: '#fff', shadowColor: '#b9c2d0', shadowOpacity: 0.22, shadowRadius: 5, elevation: 2, paddingBottom: 8 }, eventImage: { height: 62, backgroundColor: '#08b7a9', borderRadius: 9, overflow: 'hidden', position: 'relative' }, artSun: { position: 'absolute', zIndex: 2, top: 5, left: 6, width: 23, height: 27, borderRadius: 8, backgroundColor: '#fff7cc', alignItems: 'center', paddingTop: 2 }, artDate: { color: '#f56f5e', fontSize: 11, fontWeight: '800', lineHeight: 11 }, artMonth: { color: '#f0b55f', fontSize: 5, fontWeight: '800' }, artHat: { position: 'absolute', top: 10, left: 53, width: 34, height: 9, borderRadius: 8, backgroundColor: '#26354a', transform: [{ rotate: '-12deg' }] }, artFace: { position: 'absolute', top: 18, left: 61, width: 18, height: 20, borderRadius: 8, backgroundColor: '#efb27b', transform: [{ rotate: '-8deg' }] }, artEye: { position: 'absolute', width: 3, height: 3, borderRadius: 2, backgroundColor: '#26354a', top: 7, left: 4 }, artMoustache: { position: 'absolute', width: 10, height: 4, borderRadius: 5, backgroundColor: '#293548', top: 14, left: 4 }, artJacket: { position: 'absolute', top: 36, left: 45, width: 48, height: 34, borderRadius: 18, backgroundColor: '#293c53', transform: [{ rotate: '-8deg' }] }, artArm: { position: 'absolute', top: 39, left: 25, width: 56, height: 9, borderRadius: 7, backgroundColor: '#f39c54', transform: [{ rotate: '28deg' }] }, artInstrument: { position: 'absolute', top: 36, left: 86, width: 10, height: 37, borderRadius: 6, backgroundColor: '#f4ce55', transform: [{ rotate: '25deg' }] }, artSparkles: { position: 'absolute', right: 9, top: 6, color: '#fbe06d', fontSize: 17 }, artBookmark: { position: 'absolute', right: 7, bottom: 7, color: '#f36d62', fontSize: 12 }, eventName: { fontSize: 8, fontWeight: '700', color: '#46515d', marginHorizontal: 8, marginTop: 6 }, eventMeta: { fontSize: 6, color: '#a2aab3', marginHorizontal: 8, marginTop: 3 }, fadeRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 9, opacity: 0.65 }, thumb: { width: 40, height: 32, borderRadius: 7, marginRight: 5 },
  calendarTitle: { fontSize: 9, fontWeight: '700', color: '#47515e', margin: 10 }, menu: { float: 'right', color: '#9da4ae' }, month: { textAlign: 'center', color: '#4a5562', fontWeight: '700', fontSize: 8, marginBottom: 8 }, calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: 13, gap: 4 }, calendarDay: { width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }, dayText: { fontSize: 6, color: '#7e8791' }, eventBar: { height: 30, borderRadius: 7, marginHorizontal: 13, marginTop: 10, justifyContent: 'center', paddingHorizontal: 8 }, eventBarText: { color: '#fff', fontSize: 7, fontWeight: '700' },
  search: { margin: 10, height: 24, borderRadius: 8, backgroundColor: '#f1f4f6', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 7 }, searchText: { color: '#9ca5af', fontSize: 6 }, searchPin: { color: '#5962ff', fontSize: 9 }, map: { flex: 1, backgroundColor: '#e7f0ed', position: 'relative', overflow: 'hidden' }, mapRoad: { position: 'absolute', width: 260, height: 2, backgroundColor: '#fff' }, mapPin: { position: 'absolute', alignItems: 'center' }, pinIcon: { width: 17, height: 17, borderRadius: 9, textAlign: 'center', textAlignVertical: 'center', color: '#fff', fontSize: 7 }, pinLabel: { backgroundColor: '#fff', color: '#75808b', fontSize: 5, padding: 2, borderRadius: 3, marginTop: 2 },
  panel: { flex: 1, backgroundColor: '#5962ff', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -1, marginHorizontal: 18, paddingHorizontal: 27, paddingTop: 15 }, panelHandle: { width: 40, height: 3, borderRadius: 2, backgroundColor: '#7c83ff', alignSelf: 'center', marginBottom: 14 }, title: { color: '#fff', fontSize: 17, lineHeight: 24, fontWeight: '700', textAlign: 'center' }, description: { color: '#d5d7ff', fontSize: 10, lineHeight: 16, textAlign: 'center', marginTop: 12, paddingHorizontal: 9 }, footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', marginBottom: 26 }, skip: { color: '#bfc3ff', fontSize: 11, fontWeight: '600' }, next: { color: '#fff', fontSize: 11, fontWeight: '700' }, dots: { flexDirection: 'row', alignItems: 'center', gap: 5 }, dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: '#858bff' }, activeDot: { backgroundColor: '#fff', width: 6, height: 6 },
});