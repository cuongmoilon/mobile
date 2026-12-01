import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather, Ionicons } from "@expo/vector-icons";

const eventImage = require("../../assets/eventband.png");

export default function EventScreen({ onBack, onShare, onInvite, onOrganizer }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={s.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scroll}
      >
        <View style={s.hero}>
          <Image source={eventImage} style={s.heroImage} />
          <View style={s.shade} />
          <View style={[s.top, { top: insets.top + 10 }]}>
            <Pressable onPress={onBack} style={s.round}>
              <Ionicons name="chevron-back" size={22} color="#fff" />
            </Pressable>
            <Text style={s.header}>Event Details</Text>
            <Pressable onPress={onShare} style={s.round}>
              <Feather name="bookmark" size={18} color="#fff" />
            </Pressable>
          </View>
        </View>
        <View style={s.attendeeBar}>
          <AvatarStack />
          <Text style={s.going}>+20 Going</Text>
          <Pressable style={s.invite} onPress={onInvite} hitSlop={8}>
            <Text style={s.inviteText}>Invite</Text>
          </Pressable>
        </View>
        <View style={s.content}>
          <Text style={s.eventTitle}>
            International Band{`\n`}Music Concert
          </Text>
          <InfoRow
            icon="calendar"
            title="14 December, 2021"
            subtitle="Tuesday, 4:00PM - 9:00PM"
          />
          <InfoRow
            icon="map-pin"
            title="Gala Convention Center"
            subtitle="36 Guild Street London, UK"
          />
          <InfoRow
            icon="user"
            title="David Silbia"
            subtitle="Organizer"
            portrait
            onPress={onOrganizer}
          />
          <Text style={s.aboutHeading}>About Event</Text>
          <Text style={s.about}>
            Enjoy your favorite dish and a lovely time with your friends and
            family and have a great time. Food from local food trucks will be
            available.
          </Text>
        </View>
      </ScrollView>
      <Pressable style={[s.buy, { bottom: 14 + insets.bottom }]}>
        <Text style={s.buyText}>BUY TICKET $120</Text>
        <Ionicons name="arrow-forward" size={19} color="#fff" />
      </Pressable>
    </View>
  );
}

function AvatarStack() {
  return (
    <View style={s.avatarStack}>
      {["#f5a06b", "#7f8cef", "#ef8b8b"].map((color, index) => (
        <View
          key={color}
          style={[
            s.avatar,
            { backgroundColor: color },
            index > 0 && s.avatarOverlap,
          ]}
        />
      ))}
    </View>
  );
}

function InfoRow({ icon, title, subtitle, portrait, onPress }) {
  const rowContent = (
    <View style={s.row}>
      <View style={[s.icon, portrait && s.portrait]}>
        {portrait ? (
          <Text style={s.portraitText}>DS</Text>
        ) : (
          <Feather name={icon} size={18} color="#5968ff" />
        )}
      </View>
      <View style={s.rowText}>
        <Text style={s.rowTitle}>{title}</Text>
        <Text style={s.rowSub}>{subtitle}</Text>
      </View>
      {portrait && (
        <Pressable style={s.follow} onPress={onPress}>
          <Text style={s.followText}>Follow</Text>
        </Pressable>
      )}
    </View>
  );

  if (onPress) {
    return <Pressable onPress={onPress}>{rowContent}</Pressable>;
  }
  return rowContent;
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  scroll: { paddingBottom: 112 },
  hero: { height: 260, position: "relative", backgroundColor: "#3b3450" },
  heroImage: { width: "100%", height: "100%" },
  shade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(24,18,38,.34)",
  },
  top: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  round: {
    height: 38,
    width: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,.22)",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    flex: 1,
    textAlign: "center",
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  attendeeBar: {
    height: 64,
    marginHorizontal: 18,
    marginTop: -28,
    borderRadius: 16,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    shadowColor: "#8f8fa8",
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  avatarStack: { flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "#fff",
  },
  avatarOverlap: { marginLeft: -9 },
  going: {
    color: "#5968ff",
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 12,
    flex: 1,
  },
  invite: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#5968ff",
  },
  inviteText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  content: { paddingHorizontal: 18, paddingTop: 24 },
  eventTitle: {
    color: "#2f2d3c",
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
    marginBottom: 20,
  },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
  icon: {
    height: 40,
    width: 40,
    borderRadius: 12,
    backgroundColor: "#eef0ff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  portrait: { backgroundColor: "#d4684e" },
  portraitText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  rowText: { flex: 1 },
  rowTitle: { color: "#3a3746", fontSize: 13, fontWeight: "700" },
  rowSub: { color: "#a3a0ad", fontSize: 11, marginTop: 3 },
  follow: {
    marginLeft: 10,
    backgroundColor: "#eef0ff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9,
  },
  followText: { color: "#5968ff", fontSize: 11, fontWeight: "700" },
  aboutHeading: {
    color: "#2f2d3c",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 6,
    marginBottom: 10,
  },
  about: { color: "#8b8895", fontSize: 13, lineHeight: 21 },
  buy: {
    position: "absolute",
    left: 18,
    right: 18,
    height: 54,
    borderRadius: 14,
    backgroundColor: "#5968ff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#5968ff",
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  buyText: { color: "#fff", fontSize: 13, fontWeight: "700" },
});
