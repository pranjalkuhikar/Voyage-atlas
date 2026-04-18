import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useBookedHotels, useTravelStore } from "../../components/travel-store";
import {
  MetricPill,
  FilterChip,
  HotelCard,
  SectionHeader,
  TravelScaffold,
} from "../../components/travel-ui";
import { getHotelsForRegion, regions, type Region } from "../../components/travel-data";

export default function HomeScreen() {
  const router = useRouter();
  const bookedHotels = useBookedHotels();
  const { toggleSaved, isSaved, isBooked } = useTravelStore();
  const [selectedRegion, setSelectedRegion] = useState<Region>("Japan");
  const visibleHotels = getHotelsForRegion(selectedRegion);
  const heroHotel = visibleHotels[0];

  return (
    <TravelScaffold ghostLeft="Atlas" ghostRight="Stay">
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
              Good evening
            </Text>
            <Text className="mt-4 text-[42px] font-light leading-[44px] text-white">
              Book your
            </Text>
            <Text className="text-[42px] font-light leading-[44px] text-white">
              next scene
            </Text>
          </View>

          <Pressable
            className="mt-2 h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/5"
            onPress={() => router.push("/(tabs)/trips")}
          >
            <Ionicons color="#FFFFFF" name="bag-handle-outline" size={22} />
          </Pressable>
        </View>

        <Text className="mt-4 max-w-[520px] text-base leading-7 text-[#D6CCB8]">
          Choose a region, open a stay, and move it into your trips with one
          tap. Everything here is live and connected to the rest of the app.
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

        <ImageBackground
          source={{ uri: heroHotel.image }}
          resizeMode="cover"
          imageStyle={{ borderRadius: 32 }}
          style={{ minHeight: 390 }}
          className="mt-7 overflow-hidden rounded-[32px]"
        >
          <View className="absolute inset-0 bg-[#16120D]/42" />

          <View className="flex-1 justify-between p-5">
            <View className="flex-row items-start justify-between">
              <View className="rounded-full bg-black/20 px-4 py-2">
                <Text className="text-xs uppercase tracking-[2px] text-[#F6E5C0]">
                  Featured stay
                </Text>
              </View>

              <Pressable
                className="h-11 w-11 items-center justify-center rounded-full bg-black/30"
                onPress={() => toggleSaved(heroHotel.id)}
              >
                <Ionicons
                  color={isSaved(heroHotel.id) ? "#F7D89E" : "#FFFFFF"}
                  name={isSaved(heroHotel.id) ? "heart" : "heart-outline"}
                  size={20}
                />
              </Pressable>
            </View>

            <View>
              <Text className="text-xs uppercase tracking-[3px] text-[#F7D89E]">
                {heroHotel.city}, {heroHotel.country}
              </Text>
              <Text className="mt-3 text-[38px] font-light leading-[40px] text-white">
                {heroHotel.name}
              </Text>
              <Text className="mt-3 max-w-[320px] text-base leading-7 text-[#F0E5D1]">
                {heroHotel.blurb}
              </Text>

              <View className="mt-6 flex-row flex-wrap gap-3">
                <Pressable
                  className="rounded-full bg-white px-5 py-4"
                  onPress={() =>
                    router.push({
                      pathname: "/hotel/[id]",
                      params: { id: heroHotel.id },
                    })
                  }
                >
                  <Text className="text-base font-semibold text-[#15120E]">
                    View stay
                  </Text>
                </Pressable>

                <Pressable
                  className="rounded-full border border-white/12 bg-black/20 px-5 py-4"
                  onPress={() => router.push("/(tabs)/explore")}
                >
                  <Text className="text-base font-semibold text-white">
                    Browse more
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </ImageBackground>

        <View className="mt-4 flex-row flex-wrap gap-3">
          <MetricPill
            label="Booked stays"
            value={`${bookedHotels.length.toString()} live`}
          />
          <MetricPill label="Starting rate" value={`$${heroHotel.price}`} />
          <MetricPill label="Trip mood" value={heroHotel.mood} />
        </View>

        <View className="mt-8">
          <SectionHeader
            actionLabel="Open explore"
            description="Hotel cards are fully interactive. Save them, open details, or book from the next screen."
            eyebrow="Curated now"
            onAction={() => router.push("/(tabs)/explore")}
            title={selectedRegion === "All" ? "Across all regions" : selectedRegion}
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

        <View className="mt-8 rounded-[32px] border border-white/10 bg-[#171C1D] p-5">
          <Text className="text-xs uppercase tracking-[3px] text-[#F7D89E]">
            Quick route
          </Text>
          <Text className="mt-3 text-[30px] font-light leading-[32px] text-white">
            Jump by region
          </Text>

          <View className="mt-5 gap-3">
            {(["Japan", "USA", "Europe"] as const).map((region) => {
              const hotel = getHotelsForRegion(region)[0];

              return (
                <Pressable
                  key={region}
                  className="flex-row items-center justify-between rounded-[26px] border border-white/10 bg-white/5 px-4 py-4"
                  onPress={() => setSelectedRegion(region)}
                >
                  <View>
                    <Text className="text-lg font-medium text-white">{region}</Text>
                    <Text className="mt-1 text-sm text-[#D6CCB8]">
                      {hotel.city} • from ${hotel.price}
                    </Text>
                  </View>

                  <View className="h-11 w-11 items-center justify-center rounded-full bg-[#F7D89E]">
                    <Ionicons color="#17130F" name="arrow-forward" size={20} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </TravelScaffold>
  );
}
