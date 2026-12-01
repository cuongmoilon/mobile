import React, { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Feather, Ionicons } from "@expo/vector-icons";
import EventScreen from "./EventScreen";
import MapScreen from "./MapScreen";

const eventImage = require("../../assets/OnboardingScreen.png");
const bandMusicImage = require("../../assets/band_music.png");
const motherDayImage = require("../../assets/motherday.png");
const inviteImage = require("../../assets/invite.png");
const jazzImage = require("../../assets/jazz.png");
const galaImage = require("../../assets/Gala Music Festival.png");
const kidsSafeImage = require("../../assets/International Kids Safe.png");
const womenLeadershipImage = require("../../assets/Women's Leadership.png");

const allEventItems = [
  {
    id: 1,
    title: "International Band Music Concert",
    date: "10 JUNE · 9:00 PM",
    location: "36 Guild Street London, UK",
    image: bandMusicImage,
  },
  {
    id: 2,
    title: "Jo Malone London’s Mother’s Day",
    date: "1ST MAY - SAT - 2:00 PM",
    location: "Radius Gallery, Santa Cruz",
    image: motherDayImage,
  },
  {
    id: 3,
    title: "Women's leadership conference",
    date: "1ST MAY - SAT - 2:00 PM",
    location: "53 Bush St, San Francisco",
    image: womenLeadershipImage,
  },
  {
    id: 4,
    title: "International gala music festival",
    date: "1ST MAY - SAT - 2:00 PM",
    location: "36 Guild Street London, UK",
    image: galaImage,
  },
  {
    id: 5,
    title: "A virtual evening of smooth jazz",
    date: "1ST MAY - SAT - 2:00 PM",
    location: "Online / Virtual Stage",
    image: jazzImage,
  },
  {
    id: 6,
    title: "International kids safe parents night out",
    date: "1ST MAY - SAT - 2:00 PM",
    location: "Central Community Park",
    image: kidsSafeImage,
  },
];

const INVITE_FRIENDS_DATA = [
  {
    id: "1",
    name: "Alex Lee",
    followers: "2k Followers",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80",
    initial: "AL",
    color: "#f59253",
  },
  {
    id: "2",
    name: "Micheal Ulasi",
    followers: "56 Followers",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    initial: "MU",
    color: "#4e77cf",
  },
  {
    id: "3",
    name: "Cristafer",
    followers: "300 Followers",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    initial: "CR",
    color: "#8e95ab",
  },
  {
    id: "4",
    name: "David Silbia",
    followers: "5k Followers",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80",
    initial: "DS",
    color: "#6b7be8",
  },
  {
    id: "5",
    name: "Ashfak Sayem",
    followers: "402 Followers",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80",
    initial: "AS",
    color: "#f2a032",
  },
  {
    id: "6",
    name: "Rocks Velkeinjen",
    followers: "893 Followers",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    initial: "RV",
    color: "#ad6f50",
  },
  {
    id: "7",
    name: "Roman Kutepov",
    followers: "225 Followers",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
    initial: "RK",
    color: "#e2ad32",
  },
  {
    id: "8",
    name: "Cristafer Nolan",
    followers: "322 Followers",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80",
    initial: "CN",
    color: "#47c0d5",
  },
  {
    id: "9",
    name: "Jhon Wick",
    followers: "1.2k Followers",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&auto=format&fit=crop&q=80",
    initial: "JW",
    color: "#374462",
  },
  {
    id: "10",
    name: "Zenifera Bolex",
    followers: "2k Followers",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
    initial: "ZB",
    color: "#5fa379",
  },
];

const events = [
  "International Band Music Concert",
  "Jo Malone London’s Mother’s Day",
  "Women's leadership conference",
  "International gala music festival",
];

const ORGANIZER_REVIEWS = [
  {
    id: "1",
    name: "Rocks Velkeinjen",
    date: "10 Feb",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80",
    comment:
      "Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.",
  },
  {
    id: "2",
    name: "Angelina Zolly",
    date: "10 Feb",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
    comment:
      "Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.",
  },
  {
    id: "3",
    name: "Zenifero Bolex",
    date: "10 Feb",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    comment:
      "Great organizer! The atmosphere was lively, well planned and unforgettable.",
  },
  {
    id: "4",
    name: "Alex Lee",
    date: "15 Jan",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
    comment:
      "Very professional team and high-quality sound equipment. Would definitely attend again!",
  },
];

export default function MainScreens({ onLogout }) {
  const [view, setView] = useState("home");
  const [inviteReturnView, setInviteReturnView] = useState("home");
  const [organizerReturnView, setOrganizerReturnView] = useState("profile");

  const openInvite = (fromView = view) => {
    setInviteReturnView(fromView);
    setView("invite");
  };

  const openOrganizer = (fromView = view) => {
    setOrganizerReturnView(fromView);
    setView("organizer");
  };

  if (view === "menu")
    return <Menu onClose={() => setView("home")} onNavigate={setView} onLogout={onLogout} />;
  if (view === "details")
    return (
      <EventScreen
        onBack={() => setView("home")}
        onShare={() => setView("share")}
        onInvite={() => openInvite("details")}
        onOrganizer={() => openOrganizer("details")}
      />
    );
  if (view === "map") return <MapScreen onBack={() => setView("home")} />;
  if (view === "search")
    return (
      <Search
        onBack={() => setView("home")}
        onFilter={() => setView("filter")}
        onDetails={() => setView("details")}
      />
    );
  if (view === "filter") return <Filter onBack={() => setView("search")} />;
  if (view === "profile")
    return (
      <Profile
        onBack={() => setView("home")}
        onOrganizer={() => openOrganizer("profile")}
      />
    );
  if (view === "organizer")
    return (
      <Organizer
        onBack={() => setView(organizerReturnView || "profile")}
        onDetails={() => setView("details")}
      />
    );
  if (view === "notifications")
    return (
      <Notifications
        onBack={() => setView("home")}
        onInvite={() => openInvite("notifications")}
      />
    );
  if (view === "invite")
    return <InviteFriends onBack={() => setView(inviteReturnView || "home")} />;
  if (view === "share") return <ShareSheet onBack={() => setView("details")} />;
  if (view === "events")
    return (
      <AllEvents
        onBack={() => setView("home")}
        onDetails={() => setView("details")}
        onSearch={() => setView("search")}
      />
    );
  return (
    <ReferenceHome
      onMenu={() => setView("menu")}
      onDetails={() => setView("details")}
      onMap={() => setView("map")}
      onSearch={() => setView("search")}
      onProfile={() => setView("profile")}
      onEvents={() => setView("events")}
      onNotifications={() => setView("notifications")}
      onInvite={() => openInvite("home")}
    />
  );
}

function ReferenceHome({
  onMenu,
  onDetails,
  onMap,
  onSearch,
  onProfile,
  onEvents,
  onNotifications,
  onInvite,
}) {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView
      style={[ref.screen, { backgroundColor: "#4d4bf0" }]}
      edges={["top"]}
    >
      <View style={ref.homeBody}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={ref.homeContent}
        >
          <View style={ref.homeHero}>
            <View style={ref.topRow}>
              <Pressable onPress={onMenu} hitSlop={8}>
                <Feather name="menu" size={22} color="#fff" />
              </Pressable>
              <View style={ref.location}>
                <Text style={ref.locationHint}>Current Location⌄</Text>
                <Text style={ref.locationName}>New York, USA</Text>
              </View>
              <Pressable onPress={onNotifications} style={ref.roundHeader} hitSlop={8}>
                <Feather name="bell" size={16} color="#fff" />
              </Pressable>
            </View>
            <Pressable onPress={onSearch} style={ref.searchRow}>
              <Feather name="search" size={19} color="#deddff" />
              <Text style={ref.searchLabel}>Search...</Text>
              <View style={ref.filterButton}>
                <Feather name="sliders" size={11} color="#fff" />
                <Text style={ref.filterLabel}>Filters</Text>
              </View>
            </Pressable>
            <View
              style={[
                ref.topicRow,
                { position: "absolute", left: 18, right: 18, bottom: -17 },
              ]}
            >
              <Topic label="◉ Sports" color="#fb7b67" onPress={onEvents} />
              <Topic label="♫ Music" color="#f2a161" onPress={onEvents} />
              <Topic label="× Food" color="#27cdb3" onPress={onEvents} />
            </View>
          </View>
          <SectionHead
            title="Upcoming Events"
            style={{ marginTop: 43 }}
            onSeeAll={onEvents}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={ref.cards}
          >
            {events.slice(0, 3).map((title, index) => (
              <ReferenceCard
                key={title}
                title={title}
                index={index}
                onPress={onDetails}
              />
            ))}
          </ScrollView>
          <View style={ref.inviteCard}>
            <View style={ref.inviteCopyBlock}>
              <Text style={ref.inviteTitle}>Invite your friends</Text>
              <Text style={ref.inviteCopy}>Get $20 for ticket</Text>
              <Pressable onPress={onInvite} style={ref.inviteButton}>
                <Text style={ref.inviteButtonText}>INVITE</Text>
              </Pressable>
            </View>
            <Image
              source={inviteImage}
              resizeMode="contain"
              style={ref.inviteArt}
            />
          </View>
          <SectionHead
            title="Nearby You"
            style={{ marginTop: "auto" }}
            onSeeAll={onEvents}
          />
          <Pressable
            onPress={onDetails}
            style={({ pressed }) => [
              ref.nearbyCard,
              pressed && { opacity: 0.88, transform: [{ scale: 0.99 }] },
            ]}
          >
            <Image source={bandMusicImage} style={ref.nearbyArt} />
            <View style={ref.nearbyText}>
              <Text style={[ref.cardDateText, ref.nearbyDate]}>
                10 June - 9:00 PM
              </Text>
              <Text style={ref.nearbyTitleText}>
                International Gala Music{`\n`}Festival
              </Text>
              <Text style={[ref.cardAddress, ref.nearbyAddress]}>
                ⌖ 36 Guild Street London, UK
              </Text>
            </View>
            <Feather name="bookmark" size={17} color="#ef6a6e" />
          </Pressable>
        </ScrollView>
        <View
          style={[
            ref.bottomNav,
            { height: 64 + insets.bottom, paddingBottom: insets.bottom },
          ]}
        >
          <ReferenceNav icon="compass" label="Explore" active />
          <ReferenceNav icon="calendar" label="Events" onPress={onEvents} />
          <ReferenceNav icon="map-pin" label="Map" onPress={onMap} />
          <ReferenceNav icon="user" label="Profile" onPress={onProfile} />
        </View>
        <Pressable
          onPress={onEvents}
          style={({ pressed }) => [
            ref.fab,
            { bottom: 32 + insets.bottom },
            pressed && { transform: [{ scale: 0.92 }] },
          ]}
        >
          <Feather name="plus" size={24} color="#fff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
function Topic({ label, color, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        ref.topic,
        { backgroundColor: color },
        pressed && { opacity: 0.85 },
      ]}
    >
      <Text style={ref.topicText}>{label}</Text>
    </Pressable>
  );
}
function SectionHead({ title, style, onSeeAll }) {
  return (
    <View style={[ref.sectionHead, style]}>
      <Text style={ref.sectionHeading}>{title}</Text>
      <Pressable onPress={onSeeAll} hitSlop={12}>
        <Text style={ref.seeAll}>See All ›</Text>
      </Pressable>
    </View>
  );
}
function AvatarStack() {
  return (
    <View style={ref.avatarStack}>
      {["#f5a06b", "#7f8cef", "#ef8b8b"].map((color, index) => (
        <View
          key={color}
          style={[
            ref.avatar,
            { backgroundColor: color },
            index > 0 && ref.avatarOverlap,
          ]}
        />
      ))}
    </View>
  );
}
function GoingRow() {
  return (
    <View style={ref.goingRow}>
      <AvatarStack />
      <Text style={ref.goingLabel}>+20 Going</Text>
    </View>
  );
}
function ReferenceCard({ title, index, onPress }) {
  const image = index === 1 ? motherDayImage : bandMusicImage;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        ref.eventCard,
        pressed && { opacity: 0.88, transform: [{ scale: 0.98 }] },
      ]}
    >
      <View style={ref.eventArtwork}>
        <Image source={image} resizeMode="cover" style={ref.eventImage} />
        <View style={ref.dateBadge}>
          <Text style={ref.day}>10</Text>
          <Text style={ref.month}>JUNE</Text>
        </View>
        <Feather
          name="bookmark"
          size={17}
          color="#ef6a6e"
          style={ref.cardBookmark}
        />
      </View>
      <Text numberOfLines={1} style={ref.eventTitle}>
        {title}
      </Text>
      <GoingRow />
      <Text numberOfLines={1} style={[ref.cardAddress, ref.cardAddressRail]}>
        ⌖ 36 Guild Street London, UK
      </Text>
    </Pressable>
  );
}
function ReferenceNav({ icon, label, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={ref.navItem}>
      <View style={[active && ref.activeIcon]}>
        <Feather name={icon} size={18} color={active ? "#5968ff" : "#bfc0c8"} />
      </View>
      <Text style={[ref.navLabel, active && ref.navLabelActive]}>{label}</Text>
    </Pressable>
  );
}



function Home({ onMenu, onDetails, onMap, onSearch, onProfile }) {
  return (
    <SafeAreaView style={s.safe} edges={["top", "bottom"]}>
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 12 }}
      >
        <View style={s.hero}>
          <View style={s.header}>
            <Pressable onPress={onMenu}>
              <Feather name="menu" size={22} color="#FFF" />
            </Pressable>
            <View style={s.location}>
              <Text style={s.locationSmall}>Current Location⌄</Text>
              <Text style={s.locationText}>New York, USA</Text>
            </View>
            <Pressable onPress={onSearch}>
              <Feather name="bell" size={18} color="#FFF" />
            </Pressable>
          </View>
          <Pressable onPress={onSearch} style={s.search}>
            <Feather name="search" size={17} color="#d5d4ff" />
            <Text style={s.searchText}>Search...</Text>
            <Text style={s.filter}>☷ Filters</Text>
          </Pressable>
          <View style={s.chips}>
            <Chip text="◉ Sports" color="#ff8769" />
            <Chip text="♪ Music" color="#f3a067" />
            <Chip text="✕ Food" color="#34d0a8" />
          </View>
        </View>
        <Title title="Upcoming Events" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.rail}
        >
          {events.map((title) => (
            <EventCard key={title} title={title} onPress={onDetails} />
          ))}
        </ScrollView>
        <Title title="Nearby You" />
        <Pressable onPress={onDetails} style={s.nearby}>
          <Image source={eventImage} style={s.nearbyImage} />
          <View style={s.nearbyCopy}>
            <Text style={s.date}>10 June - 9:00 PM</Text>
            <Text style={s.nearbyTitle}>
              International Gala Music{`\n`}Festival
            </Text>
            <Text style={s.meta}>⌖ 36 Guild Street London, UK</Text>
          </View>
          <Text style={s.bookmark}>▮</Text>
        </Pressable>
      </ScrollView>
      <View style={[s.nav, { marginTop: 0 }]}>
        <Nav icon="compass" text="Explore" active />
        <Nav icon="calendar" text="Events" />
        <Nav icon="map-pin" text="Map" onPress={onMap} />
        <Nav icon="user" text="Profile" onPress={onProfile} />
      </View>
    </SafeAreaView>
  );
}
function EventCard({ title, onPress }) {
  return (
    <Pressable onPress={onPress} style={s.card}>
      <View style={s.cardImage}>
        <Image source={eventImage} style={s.cardAsset} />
        <View style={s.cardDate}>
          <Text>10</Text>
          <Text style={s.cardMonth}>JUNE</Text>
        </View>
        <Text style={s.cardSave}>♡</Text>
      </View>
      <Text style={s.cardTitle} numberOfLines={2}>
        {title}
      </Text>
      <Text style={s.going}>
        ◉◉ <Text style={s.goingBlue}>+20 Going</Text>
      </Text>
      <Text style={s.meta}>⌖ 36 Guild Street London, UK</Text>
    </Pressable>
  );
}
function Chip({ text, color }) {
  return (
    <View style={[s.chip, { backgroundColor: color }]}>
      <Text style={s.chipText}>{text}</Text>
    </View>
  );
}
function Title({ title }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{title}</Text>
      <Text style={s.seeAll}>See All ›</Text>
    </View>
  );
}
function Nav({ icon, text, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={s.navItem}>
      <Feather name={icon} size={17} color={active ? "#5968ff" : "#b8b8c3"} />
      <Text style={[s.navText, active && s.activeNav]}>{text}</Text>
    </Pressable>
  );
}

function Details({ onBack, onShare }) {
  return (
    <SafeAreaView style={s.safe}>
      <ScrollView>
        <View style={s.detailHero}>
          <Image source={eventImage} style={s.detailImage} />
          <Pressable onPress={onBack} style={s.overlayBack}>
            <Ionicons name="chevron-back" size={25} color="#FFF" />
          </Pressable>
          <Pressable onPress={onShare} style={s.overlayShare}>
            <Feather name="share-2" size={20} color="#FFF" />
          </Pressable>
        </View>
        <View style={s.attendees}>
          <Text style={s.going}>
            ◉◉ <Text style={s.goingBlue}>+20 Going</Text>
          </Text>
          <Text style={s.invite}>Invite</Text>
        </View>
        <View style={s.detailBody}>
          <Text style={s.detailTitle}>
            International Band{`\n`}Music Concert
          </Text>
          <Info icon="calendar" text="Tuesday, 14 December, 2021" />
          <Info icon="map-pin" text="Gala Convention Center" />
          <Info icon="user" text="Ashfaq Sayem" />
          <Text style={s.aboutTitle}>About Event</Text>
          <Text style={s.about}>
            Enjoy your favorite dish and a lovely time with your friends and
            family and have a great time. Food from local food trucks will be
            available.
          </Text>
          <Pressable style={s.ticket}>
            <Text style={s.ticketText}>BUY TICKET $120</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFF" />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
function Info({ icon, text }) {
  return (
    <View style={s.info}>
      <View style={s.infoIcon}>
        <Feather name={icon} size={17} color="#5968ff" />
      </View>
      <Text style={s.infoText}>{text}</Text>
    </View>
  );
}

function MapView({ onBack }) {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.mapScreen}>
        <Pressable onPress={onBack} style={s.mapBack}>
          <Ionicons name="chevron-back" size={24} color="#262438" />
        </Pressable>
        <View style={s.mapSearch}>
          <Feather name="search" size={14} color="#aaa" />
          <Text style={s.mapSearchText}>Find for food or restaurant...</Text>
          <Feather name="navigation" size={14} color="#5968ff" />
        </View>
        <View style={s.mapCanvas}>
          {[90, 170, 250].map((top) => (
            <View
              key={top}
              style={[
                s.road,
                { top, transform: [{ rotate: `${top % 2 ? 24 : -20}deg` }] },
              ]}
            />
          ))}
          <Marker top={95} left="34%" color="#5968ff" />
          <Marker top={145} left="67%" color="#45cfae" />
          <Marker top={225} left="25%" color="#f06d66" />
          <Marker top={278} left="74%" color="#5968ff" />
          <View style={s.mapEvent}>
            <Image source={eventImage} style={s.mapThumb} />
            <View>
              <Text style={s.date}>Wed, Apr 28 - 5:30 PM</Text>
              <Text style={s.mapEventTitle}>
                Jo Malone London’s Mother’s Day Presents
              </Text>
              <Text style={s.meta}>⌖ Radius Gallery · Santa Cruz, CA</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
function Marker({ top, left, color }) {
  return (
    <View style={[s.marker, { top, left, backgroundColor: color }]}>
      <Feather name="map-pin" size={16} color="#FFF" />
    </View>
  );
}

function Search({ onBack, onFilter, onDetails }) {
  const [query, setQuery] = useState("");
  const filtered = allEventItems.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.searchScreen}>
        <View style={s.searchTopHeader}>
          <Pressable onPress={onBack} style={s.searchBackBtn} hitSlop={12}>
            <Ionicons name="arrow-back" size={24} color="#1c1a2c" />
          </Pressable>
          <Text style={s.searchHeaderTitle}>Search</Text>
        </View>
        <View style={s.searchBarRow}>
          <Feather name="search" size={20} color="#5968ff" />
          <View style={s.searchDivider} />
          <TextInput
            placeholder="Search..."
            placeholderTextColor="#b7b5c4"
            style={s.fullSearchInput}
            value={query}
            onChangeText={setQuery}
          />
          <Pressable onPress={onFilter} hitSlop={8} style={s.filterPill}>
            <Ionicons name="options-outline" size={14} color="#fff" />
            <Text style={s.filterPillText}>Filters</Text>
          </Pressable>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
          {filtered.map((item) => (
            <Pressable
              key={item.id}
              onPress={onDetails}
              style={({ pressed }) => [
                s.result,
                pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] },
              ]}
            >
              <Image source={item.image} style={s.resultImage} />
              <View style={s.resultCopy}>
                <Text style={s.resultDate}>{item.date}</Text>
                <Text style={s.resultTitle}>{item.title}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function Menu({ onClose, onNavigate, onLogout }) {
  const items = [
    ["user", "My Profile", "profile"],
    ["message-circle", "Message", "notifications"],
    ["calendar", "Calender", "events"],
    ["bookmark", "Bookmark", "events"],
    ["mail", "Contact Us"],
    ["settings", "Settings"],
    ["help-circle", "Helps & FAQs"],
    ["log-out", "Sign Out", "logout"],
  ];
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.menuScreen}>
        <Pressable onPress={onClose} style={s.menuClose}>
          <Ionicons name="close" size={23} color="#222236" />
        </Pressable>
        <View style={s.profileCircle}>
          <Feather name="user" size={27} color="#FFF" />
        </View>
        <Text style={s.profileName}>Ashfaq Sayem</Text>
        {items.map(([icon, label, target]) => (
          <Pressable
            key={label}
            onPress={() => {
              if (target === "logout") {
                if (onLogout) onLogout();
              } else if (target) {
                onNavigate(target);
              }
            }}
            style={s.menuItem}
          >
            <Feather name={icon} size={16} color="#888895" />
            <Text style={s.menuText}>{label}</Text>
          </Pressable>
        ))}
        <View style={s.proButton}>
          <Feather name="zap" size={14} color="#0dd9e0" />
          <Text style={s.proText}>Upgrade Pro</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

function PageHeader({ title, onBack, action }) {
  return (
    <View style={s.pageHeader}>
      <Pressable onPress={onBack} hitSlop={12}>
        <Ionicons name="chevron-back" size={25} color="#272536" />
      </Pressable>
      <Text style={s.pageTitle}>{title}</Text>
      <View style={s.headerAction}>{action}</View>
    </View>
  );
}
function Profile({ onBack, onOrganizer }) {
  const [expanded, setExpanded] = useState(false);
  const interests = [
    { label: "Games Online", color: "#5a6bff" },
    { label: "Concert", color: "#eb5547" },
    { label: "Music", color: "#f28f4a" },
    { label: "Art", color: "#7656fd" },
    { label: "Movie", color: "#20cda2" },
    { label: "Others", color: "#27beea" },
  ];

  const handleEditProfile = () => {
    Alert.alert("Edit Profile", "Open edit profile screen");
  };

  const handleChangeInterest = () => {
    Alert.alert("Change Interest", "Select your favorite event categories");
  };

  return (
    <SafeAreaView style={s.profileSafeArea} edges={["top"]}>
      <View style={s.profileTopBar}>
        <Pressable onPress={onBack} hitSlop={12} style={s.profileBackBtn}>
          <Ionicons name="arrow-back" size={24} color="#161427" />
          <Text style={s.profileHeaderTitle}>Profile</Text>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.profileScroll}
      >
        <View style={s.profileHero}>
          <View style={s.profileAvatarWrap}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=220&auto=format&fit=crop&q=80",
              }}
              style={s.profileAvatarImage}
            />
          </View>
          <Text style={s.profileNameTitle}>Ashfak Sayem</Text>

          <View style={s.profileStatsRow}>
            <View style={s.profileStatBlock}>
              <Text style={s.profileStatNum}>350</Text>
              <Text style={s.profileStatLabel}>Following</Text>
            </View>
            <View style={s.profileStatDivider} />
            <View style={s.profileStatBlock}>
              <Text style={s.profileStatNum}>346</Text>
              <Text style={s.profileStatLabel}>Followers</Text>
            </View>
          </View>

          <Pressable
            onPress={handleEditProfile}
            style={({ pressed }) => [
              s.profileEditButton,
              pressed && { opacity: 0.85 },
            ]}
          >
            <Feather name="edit" size={16} color="#5968ff" />
            <Text style={s.profileEditText}>Edit Profile</Text>
          </Pressable>
        </View>

        <View style={s.profileContentSection}>
          <Text style={s.profileSectionTitle}>About Me</Text>
          <Text style={s.profileAboutParagraph}>
            Enjoy your favorite dishe and a lovely your friends and family and
            have a great time. Food from local food trucks will be available for
            purchase.{" "}
            <Text
              onPress={() => setExpanded(!expanded)}
              style={s.profileReadMore}
            >
              {expanded ? "Read Less ⌃" : "Read More ⌄"}
            </Text>
          </Text>

          <View style={s.profileInterestHeaderRow}>
            <Text style={s.profileSectionTitle}>Interest</Text>
            <Pressable
              onPress={handleChangeInterest}
              style={s.profileChangePill}
              hitSlop={8}
            >
              <Feather name="edit-2" size={11} color="#5968ff" />
              <Text style={s.profileChangeText}>CHANGE</Text>
            </Pressable>
          </View>

          <View style={s.profilePillsContainer}>
            {interests.map((item) => (
              <View
                key={item.label}
                style={[s.profileColorPill, { backgroundColor: item.color }]}
              >
                <Text style={s.profileColorPillText}>{item.label}</Text>
              </View>
            ))}
          </View>

          <Pressable
            onPress={onOrganizer}
            style={s.profileOrganizerLinkRow}
          >
            <Text style={s.profileOrganizerLinkText}>View organizer profile</Text>
            <Ionicons name="chevron-forward" size={16} color="#5968ff" />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
function Stat({ number, label }) {
  return (
    <View>
      <Text style={s.statNumber}>{number}</Text>
      <Text style={s.statLabel}>{label}</Text>
    </View>
  );
}
function Pill({ text }) {
  return (
    <View style={s.interestPill}>
      <Text style={s.interestText}>{text}</Text>
    </View>
  );
}
function StarRating({ rating = 4 }) {
  return (
    <View style={s.starRatingRow}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Ionicons
          key={star}
          name={star <= rating ? "star" : "star-outline"}
          size={14}
          color={star <= rating ? "#f5a623" : "#d8d6e2"}
        />
      ))}
    </View>
  );
}

function Organizer({ onBack, onDetails }) {
  const [activeTab, setActiveTab] = useState("ABOUT");
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followers, setFollowers] = useState(346);

  const toggleFollow = () => {
    setIsFollowing((prev) => {
      const next = !prev;
      setFollowers((count) => (next ? count + 1 : count - 1));
      return next;
    });
  };

  const handleMessage = () => {
    Alert.alert("Messages", "Start direct message conversation with David Silbia.");
  };

  return (
    <SafeAreaView style={s.orgSafeScreen} edges={["top"]}>
      <View style={s.orgTopBar}>
        <Pressable onPress={onBack} hitSlop={12} style={s.orgBackBtn}>
          <Ionicons name="arrow-back" size={24} color="#151326" />
        </Pressable>
        <Pressable
          hitSlop={12}
          style={s.orgMoreBtn}
          onPress={() => {
            Alert.alert("David Silbia", "Organizer Profile Options", [
              { text: "Share Profile" },
              { text: "Report", style: "destructive" },
              { text: "Cancel", style: "cancel" },
            ]);
          }}
        >
          <Feather name="more-vertical" size={22} color="#151326" />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.orgScrollContent}
      >
        <View style={s.orgHero}>
          <View style={s.orgAvatarWrap}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=220&auto=format&fit=crop&q=80",
              }}
              style={s.orgAvatarImage}
            />
          </View>
          <Text style={s.orgHeroName}>David Silbia</Text>

          <View style={s.orgStatsRow}>
            <View style={s.orgStatBlock}>
              <Text style={s.orgStatNumber}>350</Text>
              <Text style={s.orgStatLabel}>Following</Text>
            </View>
            <View style={s.profileStatDivider} />
            <View style={s.orgStatBlock}>
              <Text style={s.orgStatNumber}>{followers}</Text>
              <Text style={s.orgStatLabel}>Followers</Text>
            </View>
          </View>

          <View style={s.orgButtonsRow}>
            <Pressable
              onPress={toggleFollow}
              style={({ pressed }) => [
                s.orgFollowButton,
                isFollowing && s.orgFollowingButton,
                pressed && { opacity: 0.88 },
              ]}
            >
              <Feather
                name={isFollowing ? "check" : "user-plus"}
                size={18}
                color="#fff"
              />
              <Text style={s.orgFollowText}>
                {isFollowing ? "Following" : "Follow"}
              </Text>
            </Pressable>

            <Pressable
              onPress={handleMessage}
              style={({ pressed }) => [
                s.orgMessageButton,
                pressed && { opacity: 0.88 },
              ]}
            >
              <Feather name="message-circle" size={18} color="#5968ff" />
              <Text style={s.orgMessageText}>Messages</Text>
            </Pressable>
          </View>
        </View>

        {/* Tab navigation bar */}
        <View style={s.orgTabsBar}>
          {["ABOUT", "EVENT", "REVIEWS"].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={s.orgTabItem}
              >
                <Text
                  style={[s.orgTabText, isActive && s.orgTabTextActive]}
                >
                  {tab}
                </Text>
                {isActive && <View style={s.orgTabIndicator} />}
              </Pressable>
            );
          })}
        </View>

        {/* Tab Content */}
        <View style={s.orgTabBody}>
          {activeTab === "ABOUT" && (
            <View style={s.orgAboutContainer}>
              <Text style={s.orgAboutParagraph}>
                Enjoy your favorite dishe and a lovely your friends and family and
                have a great time. Food from local food trucks will be available
                for purchase.{" "}
                <Text
                  onPress={() => setAboutExpanded(!aboutExpanded)}
                  style={s.profileReadMore}
                >
                  {aboutExpanded ? "Read Less" : "Read More"}
                </Text>
              </Text>
              {aboutExpanded && (
                <Text style={[s.orgAboutParagraph, { marginTop: 14 }]}>
                  With over 8 years of experience organizing premium music
                  concerts, festivals, and live community showcases, David Silbia
                  connects world-class performers with engaged local audiences.
                </Text>
              )}
            </View>
          )}

          {activeTab === "EVENT" && (
            <View style={s.orgEventsList}>
              {allEventItems.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={onDetails}
                  style={({ pressed }) => [
                    s.result,
                    pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] },
                  ]}
                >
                  <Image source={item.image} style={s.resultImage} />
                  <View style={s.resultCopy}>
                    <Text style={s.resultDate}>{item.date}</Text>
                    <Text style={s.resultTitle}>{item.title}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          )}

          {activeTab === "REVIEWS" && (
            <View style={s.orgReviewsList}>
              {ORGANIZER_REVIEWS.map((review) => (
                <View key={review.id} style={s.orgReviewItem}>
                  <Image
                    source={{ uri: review.avatar }}
                    style={s.orgReviewAvatar}
                  />
                  <View style={s.orgReviewBody}>
                    <View style={s.orgReviewHeaderRow}>
                      <Text style={s.orgReviewName}>{review.name}</Text>
                      <Text style={s.orgReviewDate}>{review.date}</Text>
                    </View>
                    <StarRating rating={review.rating} />
                    <Text style={s.orgReviewComment}>{review.comment}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
function AllEvents({ onBack, onDetails, onSearch }) {
  const [tab, setTab] = useState("upcoming");
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.eventsPage}>
        <PageHeader
          title="Events"
          onBack={onBack}
          action={
            <Pressable onPress={onSearch} hitSlop={10}>
              <Feather name="search" size={20} color="#272536" />
            </Pressable>
          }
        />
        <View style={s.tabRow}>
          <Pressable onPress={() => setTab("upcoming")}>
            <Text style={tab === "upcoming" ? s.activeTab : s.inactiveTab}>Upcoming</Text>
          </Pressable>
          <Pressable onPress={() => setTab("past")}>
            <Text style={tab === "past" ? s.activeTab : s.inactiveTab}>Past Events</Text>
          </Pressable>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          {allEventItems.map((item) => (
            <Pressable
              onPress={onDetails}
              key={item.id}
              style={({ pressed }) => [
                s.result,
                pressed && { opacity: 0.85 },
              ]}
            >
              <Image source={item.image} style={s.resultImage} />
              <View style={s.resultCopy}>
                <Text style={s.date}>{item.date}</Text>
                <Text style={s.resultTitle}>{item.title}</Text>
                <Text style={s.meta}>{item.location}</Text>
              </View>
              <Feather name="bookmark" size={17} color="#ef6b70" />
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
function Filter({ onBack }) {
  const [selected, setSelected] = useState("Music");
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.filterPage}>
        <PageHeader
          title="Filter"
          onBack={onBack}
          action={<Text style={s.resetText}>RESET</Text>}
        />
        <Text style={s.filterLabel}>Category</Text>
        <View style={s.filterChips}>
          {["Sports", "Music", "Food", "Art", "Business"].map((item) => (
            <Pressable
              onPress={() => setSelected(item)}
              key={item}
              style={[s.filterChip, selected === item && s.filterChipSelected]}
            >
              <Text
                style={[
                  s.filterChipText,
                  selected === item && s.filterChipTextSelected,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={s.filterLabel}>Date & Time</Text>
        <View style={s.dateSelect}>
          <Feather name="calendar" size={18} color="#5968ff" />
          <Text style={s.dateSelectText}>Choose date</Text>
          <Ionicons name="chevron-forward" size={17} color="#aaa" />
        </View>
        <Text style={s.filterLabel}>Location</Text>
        <View style={s.dateSelect}>
          <Feather name="map-pin" size={18} color="#5968ff" />
          <Text style={s.dateSelectText}>New York, USA</Text>
          <Ionicons name="chevron-forward" size={17} color="#aaa" />
        </View>
        <Pressable onPress={onBack} style={s.applyButton}>
          <Text style={s.applyText}>APPLY FILTER</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
function Notifications({ onBack, onInvite }) {
  const notes = [
    "You have a new follower",
    "International Band Music Concert starts soon",
    "Your ticket has been confirmed",
  ];
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.eventsPage}>
        <PageHeader
          title="Notification"
          onBack={onBack}
          action={
            <Pressable onPress={onInvite}>
              <Feather name="user-plus" size={19} color="#5968ff" />
            </Pressable>
          }
        />
        <ScrollView>
          {notes.map((note, index) => (
            <View style={s.notification} key={note}>
              <View
                style={[
                  s.noticeIcon,
                  { backgroundColor: index === 1 ? "#fff1ed" : "#eeeefe" },
                ]}
              >
                <Feather
                  name={index === 1 ? "calendar" : "bell"}
                  size={16}
                  color="#5968ff"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.noticeText}>{note}</Text>
                <Text style={s.noticeTime}>{index + 1}h ago</Text>
              </View>
              {index === 0 && (
                <Pressable style={s.miniFollow}>
                  <Text style={s.miniFollowText}>FOLLOW</Text>
                </Pressable>
              )}
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
function InviteFriends({ onBack }) {
  const insets = useSafeAreaInsets();
  const [friends] = useState(INVITE_FRIENDS_DATA);
  const [selectedIds, setSelectedIds] = useState(["1", "3", "5", "7", "9"]);
  const [query, setQuery] = useState("");

  const toggleFriend = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFriends = friends.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSendInvite = () => {
    Alert.alert(
      "Invited",
      `Invited ${selectedIds.length} friends successfully!`,
      [{ text: "OK", onPress: onBack }]
    );
  };

  return (
    <View style={s.inviteModalScreen}>
      <Pressable style={s.inviteBackdropDismiss} onPress={onBack} />
      <View style={[s.inviteSheetContainer, { paddingBottom: insets.bottom + 10 }]}>
        <View style={s.inviteHandleBar} />
        <Text style={s.inviteSheetTitle}>Invite Friend</Text>
        <View style={s.inviteSearchRow}>
          <TextInput
            placeholder="Search"
            placeholderTextColor="#b6b4c3"
            style={s.inviteSearchInput}
            value={query}
            onChangeText={setQuery}
          />
          <Feather name="search" size={19} color="#5968ff" />
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 110 }}
        >
          {filteredFriends.map((friend) => {
            const isSelected = selectedIds.includes(friend.id);
            return (
              <Pressable
                key={friend.id}
                onPress={() => toggleFriend(friend.id)}
                style={({ pressed }) => [
                  s.inviteFriendRow,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <View style={[s.inviteAvatarWrap, { backgroundColor: friend.color }]}>
                  <Text style={s.inviteAvatarInitial}>{friend.initial}</Text>
                  <Image source={{ uri: friend.avatar }} style={s.inviteAvatarImg} />
                </View>
                <View style={s.inviteFriendInfo}>
                  <Text style={s.inviteFriendName}>{friend.name}</Text>
                  <Text style={s.inviteFriendFollowers}>{friend.followers}</Text>
                </View>
                {isSelected ? (
                  <View style={s.checkedBadge}>
                    <Ionicons name="checkmark" size={14} color="#fff" />
                  </View>
                ) : (
                  <View style={s.uncheckedBadge}>
                    <Ionicons name="checkmark" size={14} color="#d4d1df" />
                  </View>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={[s.floatingInviteContainer, { bottom: insets.bottom + 16 }]}>
          <Pressable
            onPress={handleSendInvite}
            style={({ pressed }) => [
              s.floatingInviteBtn,
              pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
            ]}
          >
            <Text style={s.floatingInviteText}>INVITE</Text>
            <View style={s.floatingInviteCircle}>
              <Ionicons name="arrow-forward" size={17} color="#fff" />
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
function ShareSheet({ onBack }) {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.shareBackdrop}>
        <Pressable style={s.shareDismiss} onPress={onBack} />
        <View style={s.sharePanel}>
          <View style={s.sheetHandle} />
          <Text style={s.shareTitle}>Share with friends</Text>
          <View style={s.shareEvent}>
            <Image source={eventImage} style={s.shareImage} />
            <View>
              <Text style={s.date}>10 JUNE · 9:00 PM</Text>
              <Text style={s.resultTitle}>
                International Band Music Concert
              </Text>
            </View>
          </View>
          <View style={s.shareOptions}>
            {[
              ["message-circle", "Message"],
              ["facebook", "Facebook"],
              ["send", "Telegram"],
              ["copy", "Copy link"],
            ].map(([icon, label]) => (
              <View key={label} style={s.shareOption}>
                <View style={s.shareRound}>
                  <Feather name={icon} size={19} color="#5968ff" />
                </View>
                <Text style={s.shareLabel}>{label}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const ref = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  homeContent: { paddingBottom: 18, flexGrow: 1 },
  homeBody: { flex: 1, backgroundColor: "#fff", minWidth: 0 },
  homeHero: {
    height: 152,
    backgroundColor: "#4d4bf0",
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    paddingHorizontal: 18,
    paddingTop: 16,
    overflow: "visible",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  location: { alignItems: "center" },
  locationHint: { color: "#d7d6ff", fontSize: 8 },
  locationName: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 2,
  },
  roundHeader: {
    height: 30,
    width: 30,
    borderRadius: 15,
    backgroundColor: "#6262f6",
    alignItems: "center",
    justifyContent: "center",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    gap: 10,
  },
  searchLabel: { color: "#e6e5ff", fontSize: 15, flex: 1 },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 15,
    backgroundColor: "#6f6ef6",
  },
  filterLabel: { color: "#fff", fontSize: 10, fontWeight: "600" },
  topicRow: { flexDirection: "row", gap: 8 },
  topic: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    paddingVertical: 9,
    borderRadius: 18,
  },
  topicText: { color: "#fff", fontSize: 11, fontWeight: "600" },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    marginTop: 19,
    marginBottom: 10,
  },
  sectionHeading: { color: "#30303d", fontSize: 17, fontWeight: "700" },
  seeAll: { color: "#a2a0aa", fontSize: 12 },
  cards: { paddingHorizontal: 18, gap: 14 },
  eventCard: {
    width: 160,
    paddingBottom: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#8f8fa8",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  eventArtwork: { height: 110, borderRadius: 12, overflow: "hidden" },
  eventImage: { height: "100%", width: "100%" },
  dateBadge: {
    position: "absolute",
    top: 9,
    left: 9,
    borderRadius: 9,
    paddingVertical: 5,
    paddingHorizontal: 8,
    backgroundColor: "#fff7de",
    alignItems: "center",
  },
  day: { color: "#403c48", fontSize: 16, fontWeight: "600" },
  month: { color: "#ef8b68", fontSize: 7, fontWeight: "700" },
  cardBookmark: { position: "absolute", top: 9, right: 9 },
  eventTitle: {
    marginHorizontal: 10,
    marginTop: 10,
    color: "#343240",
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "700",
  },
  goingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
    marginTop: 8,
  },
  avatarStack: { flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#fff",
  },
  avatarOverlap: { marginLeft: -5 },
  goingLabel: {
    color: "#5968ff",
    fontSize: 9,
    fontWeight: "600",
    marginLeft: 6,
  },
  cardAddress: { color: "#aaa8b1", fontSize: 8, marginTop: 6 },
  cardAddressRail: { marginHorizontal: 10, marginTop: 9, fontSize: 9 },
  inviteCard: {
    height: 112,
    backgroundColor: "#d9fbfb",
    marginHorizontal: 18,
    marginTop: "auto",
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    overflow: "hidden",
  },
  inviteCopyBlock: { flex: 1 },
  inviteTitle: { color: "#37555f", fontSize: 13, fontWeight: "700" },
  inviteCopy: { color: "#6d979e", fontSize: 10, marginTop: 4 },
  inviteButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginTop: 10,
    backgroundColor: "#28cfd2",
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  inviteButtonText: { color: "#fff", fontSize: 10, fontWeight: "700" },
  inviteArt: { width: 148, height: 92 },
  nearbyCard: {
    marginHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    padding: 10,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#8f8fa8",
    shadowOpacity: 0.14,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  nearbyArt: { width: 74, height: 74, borderRadius: 10 },
  nearbyText: { flex: 1 },
  nearbyAddress: { marginHorizontal: 0, marginTop: 7, fontSize: 9 },
  nearbyDate: { color: "#8985e9", fontSize: 9 },
  cardDateText: { color: "#8985e9", fontSize: 8 },
  nearbyTitleText: {
    color: "#393744",
    fontSize: 12,
    lineHeight: 15,
    fontWeight: "700",
    marginTop: 4,
  },
  bottomNav: {
    height: 68,
    borderTopWidth: 1,
    borderColor: "#f0eff3",
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  navItem: { alignItems: "center", width: 56 },
  activeIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eff0ff",
  },
  navLabel: { color: "#bbb9c1", fontSize: 9, marginTop: 4 },
  navLabelActive: { color: "#5968ff" },
  fab: {
    position: "absolute",
    alignSelf: "center",
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#5968ff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#5968ff",
    shadowOpacity: 0.45,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
});

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF" },
  page: { padding: 20, paddingBottom: 40 },
  pageHeader: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  pageTitle: { fontSize: 19, fontWeight: "700", color: "#292738" },
  headerAction: { width: 30, alignItems: "flex-end" },
  hero: {
    backgroundColor: "#4d4bf0",
    padding: 18,
    paddingTop: 14,
    paddingBottom: 18,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  location: { alignItems: "center" },
  locationSmall: { color: "#d5d5ff", fontSize: 8 },
  locationText: { color: "#FFF", fontSize: 9, fontWeight: "700" },
  search: {
    height: 42,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    gap: 8,
  },
  searchText: { color: "#d5d4ff", flex: 1, fontSize: 16 },
  filter: {
    color: "#FFF",
    backgroundColor: "#6868f5",
    borderRadius: 11,
    paddingHorizontal: 8,
    paddingVertical: 5,
    fontSize: 9,
  },
  chips: { flexDirection: "row", gap: 8 },
  chip: { borderRadius: 14, paddingHorizontal: 13, paddingVertical: 7 },
  chipText: { color: "#FFF", fontSize: 11 },
  section: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 18,
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: { color: "#303040", fontSize: 16, fontWeight: "700" },
  seeAll: { color: "#9896a2", fontSize: 11 },
  rail: { paddingHorizontal: 18, gap: 10 },
  card: {
    width: 170,
    borderRadius: 13,
    backgroundColor: "#FFF",
    shadowColor: "#aaa",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 2,
    paddingBottom: 10,
  },
  cardImage: {
    height: 108,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#10b8a8",
  },
  cardAsset: { width: "100%", height: "100%", opacity: 0.6 },
  cardDate: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#FFF7D7",
    borderRadius: 8,
    padding: 5,
    alignItems: "center",
  },
  cardMonth: { fontSize: 6, color: "#ed8b62" },
  cardSave: {
    position: "absolute",
    top: 8,
    right: 8,
    color: "#ee6a6d",
    fontSize: 18,
  },
  cardTitle: {
    color: "#31313f",
    fontSize: 12,
    fontWeight: "700",
    margin: 8,
    height: 30,
  },
  going: { color: "#ef8e72", fontSize: 10, marginHorizontal: 8 },
  goingBlue: { color: "#5968ff" },
  meta: { color: "#a3a1ac", fontSize: 9, marginHorizontal: 8, marginTop: 5 },
  nearby: {
    marginHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 12,
    shadowColor: "#aaa",
    shadowOpacity: 0.13,
    shadowRadius: 7,
    elevation: 2,
  },
  nearbyImage: { width: 64, height: 64, borderRadius: 9 },
  nearbyCopy: { flex: 1, marginLeft: 9 },
  date: { color: "#9994ef", fontSize: 9 },
  nearbyTitle: {
    color: "#333341",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 3,
  },
  bookmark: { color: "#ef6a6e", fontSize: 18, alignSelf: "flex-start" },
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 14,
    marginTop: 20,
    borderTopWidth: 1,
    borderColor: "#f1f0f4",
  },
  navItem: { alignItems: "center", gap: 3 },
  navText: { color: "#b8b8c3", fontSize: 9 },
  activeNav: { color: "#5968ff" },
  detailImage: { width: "100%", height: "100%", opacity: 0.72 },
  overlayBack: { position: "absolute", top: 15, left: 15 },
  attendees: {
    position: "absolute",
    top: 265,
    left: 22,
    right: 22,
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 11,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 3,
  },
  invite: {
    color: "#5968ff",
    backgroundColor: "#ececff",
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 8,
    fontSize: 10,
  },
  detailBody: { padding: 22, paddingTop: 42 },
  detailTitle: {
    fontSize: 22,
    lineHeight: 28,
    color: "#282638",
    fontWeight: "700",
    marginBottom: 20,
  },
  info: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  infoIcon: {
    width: 37,
    height: 37,
    borderRadius: 10,
    backgroundColor: "#eeefff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  infoText: { color: "#6d6a79", fontSize: 11 },
  aboutTitle: {
    fontSize: 15,
    color: "#302e3d",
    fontWeight: "700",
    marginTop: 8,
    marginBottom: 8,
  },
  about: { color: "#81808b", fontSize: 11, lineHeight: 18 },
  ticket: {
    height: 46,
    borderRadius: 12,
    backgroundColor: "#5968ff",
    marginTop: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  ticketText: { color: "#FFF" },
  mapScreen: { flex: 1, backgroundColor: "#eef3f1", paddingTop: 18 },
  mapBack: { position: "absolute", top: 19, left: 13, zIndex: 2 },
  mapSearch: {
    height: 40,
    backgroundColor: "#FFF",
    marginHorizontal: 45,
    borderRadius: 9,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 7,
  },
  mapSearchText: { color: "#aaa", flex: 1, fontSize: 10 },
  mapCanvas: {
    flex: 1,
    marginTop: 10,
    backgroundColor: "#e5efed",
    overflow: "hidden",
  },
  road: {
    position: "absolute",
    width: 500,
    height: 2,
    backgroundColor: "#FFF",
  },
  marker: {
    position: "absolute",
    width: 31,
    height: 31,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  mapEvent: {
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 16,
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  mapThumb: { width: 45, height: 45, borderRadius: 7, marginRight: 8 },
  mapEventTitle: {
    color: "#383644",
    fontSize: 10,
    fontWeight: "700",
    maxWidth: 220,
  },
  searchScreen: { flex: 1, paddingHorizontal: 20, paddingTop: 10, backgroundColor: "#fff" },
  searchTopHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 6,
    gap: 12,
  },
  searchBackBtn: { padding: 4 },
  searchHeaderTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1c1a2c",
  },
  searchBarRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: "#eeeaf2",
    gap: 10,
  },
  searchDivider: {
    width: 1.5,
    height: 18,
    backgroundColor: "#d5d3e0",
  },
  fullSearchInput: { flex: 1, fontSize: 15, color: "#1c1a2c" },
  filterPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#5968ff",
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 5,
  },
  filterPillText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  result: {
    flexDirection: "row",
    padding: 10,
    borderRadius: 14,
    backgroundColor: "#fff",
    shadowColor: "#8f8fa8",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 14,
    alignItems: "center",
  },
  resultImage: { width: 68, height: 68, borderRadius: 12 },
  resultCopy: { flex: 1, marginLeft: 14 },
  resultDate: {
    color: "#5968ff",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.2,
    textTransform: "uppercase",
  },
  resultTitle: {
    color: "#1c1a2c",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 4,
    lineHeight: 19,
  },
  menuScreen: {
    flex: 1,
    width: "72%",
    backgroundColor: "#FFF",
    paddingHorizontal: 24,
    paddingTop: 67,
    elevation: 5,
  },
  menuClose: { position: "absolute", top: 15, right: -44, padding: 8 },
  profileCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#5d5d68",
    alignItems: "center",
    justifyContent: "center",
  },
  profileName: {
    color: "#292838",
    fontWeight: "700",
    fontSize: 12,
    marginTop: 9,
    marginBottom: 22,
  },
  menuItem: { flexDirection: "row", alignItems: "center", height: 39, gap: 12 },
  menuText: { color: "#4c4a56", fontSize: 11 },
  proButton: {
    marginTop: "auto",
    marginBottom: 25,
    backgroundColor: "#e9ffff",
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 10,
    flexDirection: "row",
    gap: 5,
    alignSelf: "flex-start",
  },
  proText: { color: "#0ccbd0", fontSize: 9 },
  profileHero: { alignItems: "center", paddingTop: 24 },
  largeAvatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#6975d7",
    alignItems: "center",
    justifyContent: "center",
  },
  profileBigName: {
    color: "#292738",
    fontSize: 19,
    fontWeight: "700",
    marginTop: 12,
  },
  profileEmail: { color: "#9996a4", fontSize: 12, marginTop: 4 },
  followRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    gap: 24,
  },
  statNumber: {
    textAlign: "center",
    color: "#30303e",
    fontSize: 16,
    fontWeight: "700",
  },
  statLabel: { color: "#9794a2", fontSize: 10, marginTop: 4 },
  statDivider: { height: 28, width: 1, backgroundColor: "#ebeaf0" },
  editButton: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#5968ff",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  editText: { color: "#5968ff", fontSize: 10, fontWeight: "700" },
  subheading: {
    color: "#302e3e",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 27,
    marginBottom: 9,
  },
  bodyText: { color: "#85828e", fontSize: 12, lineHeight: 19 },
  interests: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  interestPill: {
    borderRadius: 16,
    backgroundColor: "#eff0ff",
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  interestText: { color: "#5968ff", fontSize: 11 },
  organizerLink: {
    flexDirection: "row",
    marginTop: 32,
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: "#f1eff4",
    paddingTop: 18,
  },
  organizerLinkText: { color: "#5968ff", fontWeight: "600", fontSize: 13 },
  organizerTop: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 22,
    gap: 13,
  },
  organizerAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#ec9d7c",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: { color: "#FFF", fontWeight: "700" },
  organizerName: { color: "#2c2a3a", fontWeight: "700", fontSize: 16 },
  muted: { color: "#9a97a4", fontSize: 11, marginTop: 4 },
  organizerButtons: { flexDirection: "row", gap: 10, marginTop: 20 },
  followButton: {
    flex: 1,
    backgroundColor: "#5968ff",
    borderRadius: 9,
    alignItems: "center",
    paddingVertical: 12,
  },
  followText: { color: "#FFF", fontSize: 11, fontWeight: "700" },
  messageButton: {
    width: 45,
    borderRadius: 9,
    backgroundColor: "#eeefff",
    justifyContent: "center",
    alignItems: "center",
  },
  organizerStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 22,
    paddingVertical: 14,
    backgroundColor: "#fafaff",
    borderRadius: 10,
  },
  eventsPage: { flex: 1, padding: 20, paddingTop: 5 },
  tabRow: {
    flexDirection: "row",
    gap: 28,
    marginVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#efedf1",
    paddingBottom: 10,
  },
  activeTab: { color: "#5968ff", fontSize: 13, fontWeight: "700" },
  inactiveTab: { color: "#a09da9", fontSize: 13 },
  filterPage: { flex: 1, padding: 20, paddingTop: 5 },
  filterLabel: {
    color: "#343241",
    fontWeight: "700",
    fontSize: 14,
    marginTop: 28,
    marginBottom: 12,
  },
  filterChips: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  filterChip: {
    borderWidth: 1,
    borderColor: "#e5e3ec",
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },
  filterChipSelected: { borderColor: "#5968ff", backgroundColor: "#eeefff" },
  filterChipText: { color: "#85828d", fontSize: 11 },
  filterChipTextSelected: { color: "#5968ff", fontWeight: "700" },
  resetText: { color: "#5968ff", fontSize: 10, fontWeight: "700" },
  dateSelect: {
    height: 52,
    borderWidth: 1,
    borderColor: "#ededf2",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
  },
  dateSelectText: { flex: 1, color: "#777482", fontSize: 12 },
  applyButton: {
    backgroundColor: "#5968ff",
    alignItems: "center",
    borderRadius: 11,
    paddingVertical: 15,
    marginTop: "auto",
    marginBottom: 12,
  },
  applyText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
  notification: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#f1eff4",
  },
  noticeIcon: {
    height: 39,
    width: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  noticeText: { color: "#4b4957", fontSize: 12, fontWeight: "600" },
  noticeTime: { color: "#aaa7b2", fontSize: 10, marginTop: 4 },
  miniFollow: {
    backgroundColor: "#eeefff",
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  miniFollowText: { color: "#5968ff", fontSize: 8, fontWeight: "700" },
  inviteModalScreen: {
    flex: 1,
    backgroundColor: "rgba(10, 8, 26, 0.75)",
    justifyContent: "flex-end",
  },
  inviteBackdropDismiss: {
    height: 70,
    width: "100%",
  },
  inviteSheetContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingTop: 12,
    position: "relative",
    overflow: "hidden",
  },
  inviteHandleBar: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#dfdde6",
    alignSelf: "center",
    marginBottom: 16,
  },
  inviteSheetTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#161427",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  inviteSearchRow: {
    marginHorizontal: 24,
    marginBottom: 14,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#ebe8f2",
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
  },
  inviteSearchInput: {
    flex: 1,
    fontSize: 14,
    color: "#1c1a2c",
  },
  inviteFriendRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  inviteAvatarWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  inviteAvatarInitial: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    position: "absolute",
  },
  inviteAvatarImg: {
    width: "100%",
    height: "100%",
  },
  inviteFriendInfo: {
    flex: 1,
  },
  inviteFriendName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#161429",
  },
  inviteFriendFollowers: {
    fontSize: 11,
    color: "#9996a6",
    marginTop: 3,
  },
  checkedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#5968ff",
    alignItems: "center",
    justifyContent: "center",
  },
  uncheckedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#ebe9f3",
    alignItems: "center",
    justifyContent: "center",
  },
  floatingInviteContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  floatingInviteBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#5968ff",
    borderRadius: 28,
    paddingVertical: 14,
    paddingLeft: 46,
    paddingRight: 16,
    shadowColor: "#5968ff",
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    minWidth: 235,
  },
  floatingInviteText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  floatingInviteCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#4857ee",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 32,
  },
  shareBackdrop: {
    flex: 1,
    backgroundColor: "rgba(20,18,35,.48)",
    justifyContent: "flex-end",
  },
  shareDismiss: { flex: 1 },
  sharePanel: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 22,
    paddingBottom: 38,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#dedce4",
  },
  shareTitle: {
    color: "#2e2b3a",
    fontSize: 17,
    fontWeight: "700",
    marginTop: 22,
  },
  shareEvent: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
    padding: 10,
    backgroundColor: "#faf9fc",
    borderRadius: 10,
  },
  shareImage: { width: 45, height: 45, borderRadius: 8 },
  shareOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 26,
  },
  shareOption: { alignItems: "center", gap: 7 },
  shareRound: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#eeefff",
    alignItems: "center",
    justifyContent: "center",
  },
  shareLabel: { color: "#696674", fontSize: 10 },
  orgSafeScreen: { flex: 1, backgroundColor: "#fff" },
  orgTopBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 6,
  },
  orgBackBtn: { padding: 6 },
  orgMoreBtn: { padding: 6 },
  orgScrollContent: { paddingBottom: 40 },
  orgHero: { alignItems: "center", paddingHorizontal: 24, paddingTop: 10 },
  orgAvatarWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    overflow: "hidden",
    backgroundColor: "#e8eaf6",
    shadowColor: "#aaa",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 4,
  },
  orgAvatarImage: { width: "100%", height: "100%" },
  orgHeroName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#161427",
    marginTop: 14,
  },
  orgStatsRow: { flexDirection: "row", alignItems: "center", marginTop: 16 },
  orgStatBlock: { alignItems: "center", minWidth: 70 },
  orgStatNumber: { fontSize: 16, fontWeight: "700", color: "#161427" },
  orgStatLabel: { fontSize: 12, color: "#747688", marginTop: 3 },
  orgStatDivider: {
    width: 1,
    height: 32,
    backgroundColor: "#e8e7ee",
    marginHorizontal: 26,
  },
  orgButtonsRow: {
    flexDirection: "row",
    gap: 14,
    marginTop: 22,
    width: "100%",
  },
  orgFollowButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#5968ff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#5968ff",
    shadowOpacity: 0.28,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  orgFollowingButton: { backgroundColor: "#4251ea" },
  orgFollowText: { color: "#fff", fontSize: 15, fontWeight: "600" },
  orgMessageButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#5968ff",
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  orgMessageText: { color: "#5968ff", fontSize: 15, fontWeight: "600" },
  orgTabsBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 26,
    borderBottomWidth: 1,
    borderColor: "#ede9f2",
  },
  orgTabItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    position: "relative",
  },
  orgTabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#747688",
    letterSpacing: 0.5,
  },
  orgTabTextActive: { color: "#5968ff", fontWeight: "700" },
  orgTabIndicator: {
    position: "absolute",
    bottom: -1,
    width: 44,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#5968ff",
  },
  orgTabBody: { paddingHorizontal: 20, paddingTop: 18 },
  orgEventsList: { paddingTop: 4 },
  orgReviewsList: { paddingTop: 4 },
  orgReviewItem: {
    flexDirection: "row",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#f1eff5",
    gap: 14,
  },
  orgReviewAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#e2e4ea",
  },
  orgReviewBody: { flex: 1 },
  orgReviewHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orgReviewName: { fontSize: 15, fontWeight: "700", color: "#161427" },
  orgReviewDate: { fontSize: 11, color: "#9a97a6" },
  starRatingRow: { flexDirection: "row", gap: 3, marginTop: 4 },
  orgReviewComment: {
    fontSize: 13,
    color: "#747688",
    lineHeight: 19,
    marginTop: 8,
  },
  orgAboutContainer: { paddingTop: 6 },
  orgAboutParagraph: {
    fontSize: 14,
    color: "#747688",
    lineHeight: 23,
    letterSpacing: 0.2,
  },
  profileSafeArea: { flex: 1, backgroundColor: "#fff" },
  profileTopBar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 6,
  },
  profileBackBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    alignSelf: "flex-start",
  },
  profileHeaderTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#161427",
  },
  profileScroll: { paddingBottom: 40 },
  profileAvatarWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    overflow: "hidden",
    backgroundColor: "#eef0f8",
    shadowColor: "#aaa",
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 4,
  },
  profileAvatarImage: { width: "100%", height: "100%" },
  profileNameTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#161427",
    marginTop: 14,
  },
  profileStatsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  profileStatBlock: { alignItems: "center", minWidth: 70 },
  profileStatNum: { fontSize: 16, fontWeight: "700", color: "#161427" },
  profileStatLabel: { fontSize: 12, color: "#747688", marginTop: 3 },
  profileStatDivider: {
    width: 1,
    height: 32,
    backgroundColor: "#e8e7ee",
    marginHorizontal: 26,
  },
  profileEditButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1.5,
    borderColor: "#5968ff",
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 26,
    marginTop: 18,
    backgroundColor: "#fff",
  },
  profileEditText: { color: "#5968ff", fontSize: 15, fontWeight: "600" },
  profileContentSection: { paddingHorizontal: 22, marginTop: 24 },
  profileSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#161427",
  },
  profileAboutParagraph: {
    fontSize: 14,
    color: "#747688",
    lineHeight: 23,
    marginTop: 10,
    letterSpacing: 0.2,
  },
  profileReadMore: { color: "#5968ff", fontWeight: "600" },
  profileInterestHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 26,
    marginBottom: 14,
  },
  profileChangePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#eeefff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  profileChangeText: {
    color: "#5968ff",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  profilePillsContainer: { flexDirection: "row", flexWrap: "wrap", gap: 9 },
  profileColorPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  profileColorPillText: { color: "#fff", fontSize: 13, fontWeight: "600" },
  profileOrganizerLinkRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 36,
    borderTopWidth: 1,
    borderColor: "#f1eff5",
    paddingTop: 16,
  },
  profileOrganizerLinkText: {
    color: "#5968ff",
    fontWeight: "600",
    fontSize: 14,
  },
});
