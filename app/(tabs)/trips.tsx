import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ImageBackground, Pressable, ScrollView, Text, View } from "react-native";
import {
  useBookedHotels,
  useSavedHotels,
  useTravelStore,
} from "../../components/travel-store";
import {
  MetricPill,
  FilterChip,
  SectionHeader,
  TravelScaffold,
} from "../../components/travel-ui";
import type { Hotel } from "../../components/travel-data";

type TripMode = "Upcoming" | "Saved";

function TripStayCard({
  hotel,
  actionLabel,
  onAction,
  onSecondaryAction,
  secondaryLabel,
}: {
  hotel: Hotel;
  actionLabel: string;
  onAction: () => void;
  onSecondaryAction: () => void;
  secondaryLabel: string;
}) {
  return (
    <View className="overflow-hidden rounded-[30px] border border-white/10 bg-[#171C1D]">
      <ImageBackground
        source={{ uri: hotel.image }}
        resizeMode="cover"
        style={{ height: 210, justifyContent: "space-between" }}
      >
        <View className="absolute inset-0 bg-black/30" />
        <View className="flex-row items-start justify-between p-4">
          <View className="rounded-full bg-black/25 px-4 py-2">
            <Text className="text-xs uppercase tracking-[2px] text-[#F6E5C0]">
              {hotel.region}
            </Text>
          </View>
          <View className="rounded-full border border-white/12 bg-black/20 px-3 py-2">
            <Text className="text-xs font-semibold text-white">
              {hotel.nightsLabel}
            </Text>
          </View>
        </View>

        <View className="p-4">
          <Text className="text-[30px] font-light leading-[32px] text-white">
            {hotel.name}
          </Text>
          <Text className="mt-2 text-sm text-[#EFE5D1]">
            {hotel.city}, {hotel.country}
          </Text>
        </View>
      </ImageBackground>

      <View className="gap-4 p-5">
        <Text className="text-sm leading-6 text-[#D6CCB8]">{hotel.blurb}</Text>

        <View className="flex-row flex-wrap gap-2">
          {hotel.perks.map((perk) => (
            <View
              key={perk}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2"
            >
              <Text className="text-xs font-medium text-[#EEE4D0]">{perk}</Text>
            </View>
          ))}
        </View>

        <View className="flex-row gap-3">
          <Pressable
            className="flex-1 rounded-full bg-white px-4 py-4"
            onPress={onAction}
          >
            <Text className="text-center text-base font-semibold text-[#15120E]">
              {actionLabel}
            </Text>
          </Pressable>

          <Pressable
            className="flex-1 rounded-full border border-white/12 bg-white/5 px-4 py-4"
            onPress={onSecondaryAction}
          >
            <Text className="text-center text-base font-semibold text-white">
              {secondaryLabel}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function TripsScreen() {
  const router = useRouter();
  const bookedHotels = useBookedHotels();
  const savedHotels = useSavedHotels();
  const { bookHotel, removeBooking, toggleSaved, isBooked } = useTravelStore();
  const [tripMode, setTripMode] = useState<TripMode>("Upcoming");
  const visibleHotels = tripMode === "Upcoming" ? bookedHotels : savedHotels;

  return (
    <TravelScaffold ghostLeft="Journeys" ghostRight="Plans">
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
              Your collection
            </Text>
            <Text className="mt-4 text-[42px] font-light leading-[44px] text-white">
              Trips you
            </Text>
            <Text className="text-[42px] font-light leading-[44px] text-white">
              can act on
            </Text>
          </View>

          <Pressable
            className="mt-2 h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/5"
            onPress={() => router.push("/(tabs)/explore")}
          >
            <Ionicons color="#FFFFFF" name="add-outline" size={24} />
          </Pressable>
        </View>

        <Text className="mt-4 max-w-[520px] text-base leading-7 text-[#D6CCB8]">
          Saved stays and booked hotels live together here. Switch modes, remove
          plans, or jump back into a hotel detail screen to change your mind.
        </Text>

        <View className="mt-5 flex-row gap-3">
          {(["Upcoming", "Saved"] as const).map((mode) => (
            <FilterChip
              key={mode}
              active={tripMode === mode}
              label={mode}
              onPress={() => setTripMode(mode)}
            />
          ))}
        </View>

        <View className="mt-4 flex-row flex-wrap gap-3">
          <MetricPill label="Booked" value={bookedHotels.length.toString()} />
          <MetricPill label="Saved" value={savedHotels.length.toString()} />
          <MetricPill label="Focus" value={tripMode} />
        </View>

        <View className="mt-8">
          <SectionHeader
            actionLabel="Explore more"
            eyebrow="Live list"
            onAction={() => router.push("/(tabs)/explore")}
            title={tripMode === "Upcoming" ? "Booked hotels" : "Saved hotels"}
          />
        </View>

        {visibleHotels.length === 0 ? (
          <View className="mt-6 rounded-[30px] border border-white/10 bg-[#171C1D] p-6">
            <Text className="text-[28px] font-light leading-[30px] text-white">
              Nothing here yet
            </Text>
            <Text className="mt-3 text-base leading-7 text-[#D6CCB8]">
              Open Explore, tap a hotel, then book or save it. This screen will
              update right away.
            </Text>
            <Pressable
              className="mt-6 self-start rounded-full bg-white px-5 py-4"
              onPress={() => router.push("/(tabs)/explore")}
            >
              <Text className="text-base font-semibold text-[#15120E]">
                Browse stays
              </Text>
            </Pressable>
          </View>
        ) : (
          <View className="mt-6 gap-5">
            {visibleHotels.map((hotel) => (
              <TripStayCard
                key={hotel.id}
                actionLabel={
                  tripMode === "Upcoming"
                    ? "View stay"
                    : isBooked(hotel.id)
                      ? "View trips"
                      : "Book now"
                }
                hotel={hotel}
                onAction={() => {
                  if (tripMode === "Saved" && !isBooked(hotel.id)) {
                    bookHotel(hotel.id);
                    setTripMode("Upcoming");
                    return;
                  }

                  router.push({
                    pathname: "/hotel/[id]",
                    params: { id: hotel.id },
                  });
                }}
                onSecondaryAction={() => {
                  if (tripMode === "Upcoming") {
                    removeBooking(hotel.id);
                    return;
                  }

                  toggleSaved(hotel.id);
                }}
                secondaryLabel={
                  tripMode === "Upcoming" ? "Remove trip" : "Remove saved"
                }
              />
            ))}
          </View>
        )}
      </ScrollView>
    </TravelScaffold>
  );
}
