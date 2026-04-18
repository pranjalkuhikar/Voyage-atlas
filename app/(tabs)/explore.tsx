import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useTravelStore } from "../../components/travel-store";
import {
  FilterChip,
  HotelCard,
  SectionHeader,
  TravelScaffold,
} from "../../components/travel-ui";
import {
  getHotelById,
  hotels,
  moods,
  regions,
  type Mood,
  type Region,
} from "../../components/travel-data";

const markerPositions = [
  { top: 42, left: 34 },
  { top: 118, left: 170 },
  { top: 74, right: 40 },
  { bottom: 42, left: 96 },
];

export default function ExploreScreen() {
  const router = useRouter();
  const { toggleSaved, isSaved, isBooked } = useTravelStore();
  const [selectedRegion, setSelectedRegion] = useState<Region>("All");
  const [selectedMood, setSelectedMood] = useState<Mood>("Zen");
  const [selectedHotelId, setSelectedHotelId] = useState("kyoto-zen-house");

  const filteredHotels = hotels.filter((hotel) => {
    const matchesRegion =
      selectedRegion === "All" ? true : hotel.region === selectedRegion;
    const matchesMood = selectedMood ? hotel.mood === selectedMood : true;
    return matchesRegion && matchesMood;
  });
  const visibleHotels = filteredHotels.length > 0 ? filteredHotels : hotels;
  const selectedHotel =
    visibleHotels.find((hotel) => hotel.id === selectedHotelId) ??
    visibleHotels[0] ??
    getHotelById("kyoto-zen-house")!;

  return (
    <TravelScaffold ghostLeft="Drift" ghostRight="Explore">
      <StatusBar style="light" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: 18,
          paddingTop: 16,
          paddingBottom: 130,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-start justify-between gap-4">
          <View className="flex-1">
            <Text className="text-xs uppercase tracking-[4px] text-[#F7D89E]">
              Choose your stay
            </Text>
            <Text className="mt-4 text-[42px] font-light leading-[44px] text-white">
              Filter by
            </Text>
            <Text className="text-[42px] font-light leading-[44px] text-white">
              city and mood
            </Text>
          </View>

          <Pressable
            className="mt-2 h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/5"
            onPress={() => router.push("/(tabs)/trips")}
          >
            <Ionicons color="#FFFFFF" name="bookmark-outline" size={22} />
          </Pressable>
        </View>

        <Text className="mt-4 max-w-[540px] text-base leading-7 text-[#D6CCB8]">
          Tap regions, switch moods, then pick a marker or card. The highlighted
          hotel updates live below the route board.
        </Text>

        <View className="mt-6 flex-row flex-wrap gap-3">
          {regions.map((region) => (
            <FilterChip
              key={region}
              active={selectedRegion === region}
              label={region}
              onPress={() => setSelectedRegion(region)}
            />
          ))}
        </View>

        <View className="mt-4 flex-row flex-wrap gap-3">
          {moods.map((mood) => (
            <FilterChip
              key={mood}
              active={selectedMood === mood}
              label={mood}
              onPress={() => setSelectedMood(mood)}
            />
          ))}
        </View>

        <View className="mt-7 rounded-[32px] border border-white/10 bg-[#171C1D] p-5">
          <SectionHeader
            description="Each marker opens a hotel that fits your current filters."
            eyebrow="Route board"
            title="Tap a live marker"
          />

          <View className="mt-5 h-[260px] overflow-hidden rounded-[28px] border border-white/10 bg-[#282115]">
            <View className="absolute inset-x-8 top-16 h-px rotate-[9deg] bg-white/15" />
            <View className="absolute inset-x-12 top-36 h-px rotate-[-8deg] bg-white/12" />
            <View className="absolute left-8 top-10 h-24 w-24 rounded-full border border-white/10" />
            <View className="absolute right-8 top-8 h-32 w-40 rounded-[28px] border border-white/10" />
            <View className="absolute bottom-8 left-14 h-16 w-28 rounded-[22px] border border-white/10" />

            {visibleHotels.slice(0, 4).map((hotel, index) => (
              <Pressable
                key={hotel.id}
                className={`absolute h-14 w-14 items-center justify-center rounded-full ${
                  selectedHotel.id === hotel.id
                    ? "bg-white"
                    : "border border-white/12 bg-black/25"
                }`}
                onPress={() => setSelectedHotelId(hotel.id)}
                style={markerPositions[index]}
              >
                <Ionicons
                  color={selectedHotel.id === hotel.id ? "#17130F" : "#F7D89E"}
                  name="location"
                  size={22}
                />
              </Pressable>
            ))}

            <View className="absolute bottom-4 left-4 rounded-full bg-black/25 px-3 py-2">
              <Text className="text-xs font-medium text-[#F6E5C0]">
                {selectedMood} route
              </Text>
            </View>
          </View>
        </View>

        <View className="mt-7">
          <HotelCard
            booked={isBooked(selectedHotel.id)}
            buttonLabel="Book hotel"
            containerClassName="w-full"
            hotel={selectedHotel}
            onOpen={() =>
              router.push({
                pathname: "/hotel/[id]",
                params: { id: selectedHotel.id },
              })
            }
            onSave={() => toggleSaved(selectedHotel.id)}
            saved={isSaved(selectedHotel.id)}
          />
        </View>

        <View className="mt-8">
          <SectionHeader
            actionLabel="Back home"
            eyebrow="More stays"
            onAction={() => router.push("/(tabs)/home")}
            title="Swipe through the collection"
          />
        </View>

        <ScrollView
          horizontal
          className="mt-5"
          showsHorizontalScrollIndicator={false}
        >
          <View className="flex-row gap-4 pr-6">
            {visibleHotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                booked={isBooked(hotel.id)}
                hotel={hotel}
                onOpen={() =>
                  router.push({
                    pathname: "/hotel/[id]",
                    params: { id: hotel.id },
                  })
                }
                onSave={() => toggleSaved(hotel.id)}
                saved={isSaved(hotel.id)}
              />
            ))}
          </View>
        </ScrollView>
      </ScrollView>
    </TravelScaffold>
  );
}
