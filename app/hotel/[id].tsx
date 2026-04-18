import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { getHotelById } from "../../components/travel-data";
import { useTravelStore } from "../../components/travel-store";
import { FilterChip, TravelScaffold } from "../../components/travel-ui";

const roomOptions = ["Suite", "Garden", "Skyline"] as const;

export default function HotelDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string | string[] }>();
  const hotelId = Array.isArray(id) ? id[0] : id;
  const hotel = hotelId ? getHotelById(hotelId) : undefined;
  const { toggleSaved, bookHotel, isBooked, isSaved } = useTravelStore();
  const [nights, setNights] = useState(3);
  const [selectedRoom, setSelectedRoom] =
    useState<(typeof roomOptions)[number]>("Suite");

  if (!hotel) {
    return (
      <TravelScaffold ghostLeft="Stay">
        <StatusBar style="light" />
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-[30px] font-light text-white">
            Hotel not found
          </Text>
          <Pressable
            className="mt-6 rounded-full bg-white px-5 py-4"
            onPress={() => router.replace("/(tabs)/explore")}
          >
            <Text className="text-base font-semibold text-[#15120E]">
              Back to explore
            </Text>
          </Pressable>
        </View>
      </TravelScaffold>
    );
  }

  const roomAddon = selectedRoom === "Suite" ? 0 : selectedRoom === "Garden" ? 40 : 90;
  const nightlyTotal = hotel.price + roomAddon;
  const grandTotal = nightlyTotal * nights;
  const alreadyBooked = isBooked(hotel.id);

  return (
    <TravelScaffold ghostLeft={hotel.city} ghostRight={hotel.region}>
      <StatusBar style="light" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: 18,
          paddingTop: 16,
          paddingBottom: 48,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <Pressable
            className="h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/5"
            onPress={() => router.back()}
          >
            <Ionicons color="#FFFFFF" name="arrow-back" size={22} />
          </Pressable>

          <Pressable
            className="h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/5"
            onPress={() => toggleSaved(hotel.id)}
          >
            <Ionicons
              color={isSaved(hotel.id) ? "#F7D89E" : "#FFFFFF"}
              name={isSaved(hotel.id) ? "heart" : "heart-outline"}
              size={22}
            />
          </Pressable>
        </View>

        <ImageBackground
          source={{ uri: hotel.image }}
          resizeMode="cover"
          imageStyle={{ borderRadius: 34 }}
          style={{ minHeight: 360 }}
          className="mt-6 overflow-hidden rounded-[34px]"
        >
          <View className="absolute inset-0 bg-[#16120D]/38" />

          <View className="flex-1 justify-between p-5">
            <View className="flex-row items-start justify-between gap-4">
              <View className="rounded-full bg-black/20 px-4 py-2">
                <Text className="text-xs uppercase tracking-[2px] text-[#F6E5C0]">
                  {hotel.region}
                </Text>
              </View>

              <View className="rounded-full bg-black/25 px-4 py-2">
                <Text className="text-sm font-semibold text-white">
                  {hotel.rating.toFixed(1)} rating
                </Text>
              </View>
            </View>

            <View>
              <Text className="text-xs uppercase tracking-[3px] text-[#F7D89E]">
                {hotel.city}, {hotel.country}
              </Text>
              <Text className="mt-3 text-[40px] font-light leading-[42px] text-white">
                {hotel.name}
              </Text>
              <Text className="mt-3 max-w-[360px] text-base leading-7 text-[#EFE5D1]">
                {hotel.blurb}
              </Text>
            </View>
          </View>
        </ImageBackground>

        <View className="mt-7 rounded-[30px] border border-white/10 bg-[#171C1D] p-5">
          <Text className="text-xs uppercase tracking-[3px] text-[#F7D89E]">
            Room style
          </Text>
          <View className="mt-4 flex-row flex-wrap gap-3">
            {roomOptions.map((room) => (
              <FilterChip
                key={room}
                active={selectedRoom === room}
                label={room}
                onPress={() => setSelectedRoom(room)}
              />
            ))}
          </View>

          <Text className="mt-6 text-xs uppercase tracking-[3px] text-[#F7D89E]">
            Nights
          </Text>
          <View className="mt-4 flex-row items-center justify-between rounded-[24px] bg-white/5 px-4 py-4">
            <Text className="text-lg text-white">{nights} nights</Text>

            <View className="flex-row items-center gap-3">
              <Pressable
                className="h-11 w-11 items-center justify-center rounded-full bg-white/10"
                onPress={() => setNights((current) => Math.max(1, current - 1))}
              >
                <Ionicons color="#FFFFFF" name="remove" size={18} />
              </Pressable>
              <Pressable
                className="h-11 w-11 items-center justify-center rounded-full bg-white"
                onPress={() => setNights((current) => current + 1)}
              >
                <Ionicons color="#17130F" name="add" size={18} />
              </Pressable>
            </View>
          </View>
        </View>

        <View className="mt-7 rounded-[30px] border border-white/10 bg-[#171C1D] p-5">
          <Text className="text-xs uppercase tracking-[3px] text-[#F7D89E]">
            Included
          </Text>
          <View className="mt-4 flex-row flex-wrap gap-3">
            {hotel.perks.map((perk) => (
              <View
                key={perk}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-3"
              >
                <Text className="text-sm text-[#EEE4D0]">{perk}</Text>
              </View>
            ))}
          </View>

          <View className="mt-6 rounded-[24px] bg-white/5 p-4">
            <Text className="text-xs uppercase tracking-[3px] text-[#F7D89E]">
              Itinerary idea
            </Text>
            <Text className="mt-3 text-base leading-7 text-[#D6CCB8]">
              Day one arrival, sunset dinner, and a slow second morning with a
              guide already matched to this stay.
            </Text>
          </View>
        </View>

        <View className="mt-7 rounded-[30px] border border-white/10 bg-[#171C1D] p-5">
          <Text className="text-xs uppercase tracking-[3px] text-[#F7D89E]">
            Booking summary
          </Text>

          <View className="mt-4 gap-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-base text-[#D6CCB8]">Nightly rate</Text>
              <Text className="text-base text-white">${nightlyTotal}</Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-base text-[#D6CCB8]">Room upgrade</Text>
              <Text className="text-base text-white">${roomAddon}</Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-base text-[#D6CCB8]">Length</Text>
              <Text className="text-base text-white">{nights} nights</Text>
            </View>
          </View>

          <View className="mt-5 h-px bg-white/10" />

          <View className="mt-5 flex-row items-center justify-between">
            <Text className="text-lg font-medium text-white">Total</Text>
            <Text className="text-[28px] font-semibold text-white">
              ${grandTotal}
            </Text>
          </View>
        </View>

        <View className="mt-7 flex-row gap-3">
          <Pressable
            className="flex-1 rounded-full bg-white px-5 py-4"
            onPress={() => {
              if (!alreadyBooked) {
                bookHotel(hotel.id);
              }

              router.push("/(tabs)/trips");
            }}
          >
            <Text className="text-center text-base font-semibold text-[#15120E]">
              {alreadyBooked ? "View in trips" : "Book this hotel"}
            </Text>
          </Pressable>

          <Pressable
            className="flex-1 rounded-full border border-white/12 bg-white/5 px-5 py-4"
            onPress={() => toggleSaved(hotel.id)}
          >
            <Text className="text-center text-base font-semibold text-white">
              {isSaved(hotel.id) ? "Saved" : "Save for later"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </TravelScaffold>
  );
}
