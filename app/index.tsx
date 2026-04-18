import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import type { Href } from "expo-router";
import { useState } from "react";
import {
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import type { Region } from "../components/travel-data";
import { hotels } from "../components/travel-data";
import { FilterChip, TravelScaffold } from "../components/travel-ui";

const onboardingRegions: Exclude<Region, "All">[] = [
  "Japan",
  "USA",
  "Europe",
];

const previewRoutes = [
  {
    title: "Home",
    subtitle: "Start with a cinematic stay",
    route: "/(tabs)/home" as Href,
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Explore",
    subtitle: "Switch cities, moods, and hotels",
    route: "/(tabs)/explore" as Href,
    image:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Trips",
    subtitle: "See what you booked and saved",
    route: "/(tabs)/trips" as Href,
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Index() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [selectedRegion, setSelectedRegion] =
    useState<Exclude<Region, "All">>("Japan");
  const activeHotel =
    hotels.find((hotel) => hotel.region === selectedRegion) ?? hotels[0];
  const previewWidth = width > 900 ? 320 : Math.min(width - 74, 280);

  return (
    <TravelScaffold ghostLeft="Voyage" ghostRight="Atlas">
      <StatusBar style="light" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: width > 900 ? 28 : 18,
          paddingTop: 18,
          paddingBottom: 48,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="max-w-[620px]">
          <Text className="text-xs uppercase tracking-[4px] text-[#F7D89E]">
            Travel booking concept
          </Text>
          <Text className="mt-4 text-[46px] font-light leading-[48px] text-white">
            Japan, USA,
          </Text>
          <Text className="text-[46px] font-light leading-[48px] text-white">
            Europe, one flow
          </Text>
          <Text className="mt-4 max-w-[520px] text-base leading-7 text-[#D6CCB8]">
            Start with a polished intro, step into a real tabbed travel app,
            then book hotels through a stack detail page. The whole experience
            keeps the same premium olive-and-gold mood.
          </Text>
        </View>

        <View className="mt-7 flex-row flex-wrap gap-3">
          {onboardingRegions.map((region) => (
            <FilterChip
              key={region}
              active={selectedRegion === region}
              label={region}
              onPress={() => setSelectedRegion(region)}
            />
          ))}
        </View>

        <ImageBackground
          source={{ uri: activeHotel.image }}
          resizeMode="cover"
          style={{ minHeight: width > 900 ? 420 : 520 }}
          imageStyle={{ borderRadius: 34 }}
          className="mt-8 overflow-hidden rounded-[34px]"
        >
          <View className="absolute inset-0 rounded-[34px] bg-[#16120D]/45" />

          <View className="flex-1 justify-between px-5 py-5">
            <View className="flex-row items-start justify-between gap-4">
              <View className="rounded-full bg-black/25 px-4 py-2">
                <Text className="text-xs uppercase tracking-[2px] text-[#F6E5C0]">
                  {activeHotel.region} spotlight
                </Text>
              </View>

              <Pressable
                className="rounded-full border border-white/12 bg-white/10 px-4 py-2"
                onPress={() => router.push("/(tabs)/explore")}
              >
                <Text className="text-sm font-semibold text-white">
                  Preview hotels
                </Text>
              </Pressable>
            </View>

            <View className="max-w-[420px]">
              <Text className="text-[52px] font-light leading-[54px] text-white">
                Book travel,
              </Text>
              <Text className="text-[52px] font-light leading-[54px] text-white">
                beautifully
              </Text>
              <Text className="mt-4 text-base leading-7 text-[#EFE5D2]">
                {activeHotel.name} is the current mood pick. Open the app to
                switch between destinations, save favorites, and move stays into
                your trips list.
              </Text>

              <View className="mt-6 flex-row flex-wrap gap-3">
                <Pressable
                  className="rounded-full bg-white px-5 py-4"
                  onPress={() => router.replace("/(tabs)/home")}
                >
                  <Text className="text-base font-semibold text-[#16120E]">
                    Start the journey
                  </Text>
                </Pressable>

                <Pressable
                  className="rounded-full border border-white/12 bg-black/20 px-5 py-4"
                  onPress={() => router.push("/(tabs)/trips")}
                >
                  <Text className="text-base font-semibold text-white">
                    See saved trips
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </ImageBackground>

        <View className="mt-9">
          <Text className="text-xs uppercase tracking-[4px] text-[#F7D89E]">
            Three screens inside
          </Text>
          <Text className="mt-3 text-[34px] font-light leading-[36px] text-white">
            Tap a screen preview
          </Text>
        </View>

        <ScrollView
          horizontal
          className="mt-5"
          showsHorizontalScrollIndicator={false}
        >
          <View className="flex-row gap-4 pr-6">
            {previewRoutes.map((preview) => (
              <Pressable
                key={preview.title}
                className="overflow-hidden rounded-[30px] border border-white/10 bg-[#181D1E]"
                onPress={() => router.push(preview.route)}
                style={{ width: previewWidth }}
              >
                <ImageBackground
                  source={{ uri: preview.image }}
                  resizeMode="cover"
                  style={{ height: 220, justifyContent: "flex-end" }}
                >
                  <View className="absolute inset-0 bg-black/30" />
                  <View className="px-5 pb-5">
                    <Text className="text-xs uppercase tracking-[3px] text-[#F6DCA7]">
                      {preview.title}
                    </Text>
                    <Text className="mt-3 text-[30px] font-light leading-[32px] text-white">
                      {preview.subtitle}
                    </Text>
                  </View>
                </ImageBackground>

                <View className="flex-row items-center justify-between px-5 py-4">
                  <Text className="text-sm text-[#D7CCB8]">
                    Open {preview.title.toLowerCase()}
                  </Text>
                  <View className="h-11 w-11 items-center justify-center rounded-full bg-[#F7D89E]">
                    <Text className="text-lg text-[#16120E]">{`>`}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </ScrollView>
    </TravelScaffold>
  );
}
