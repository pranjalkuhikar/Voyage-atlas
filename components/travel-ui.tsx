import { Ionicons } from "@expo/vector-icons";
import { ImageBackground, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Hotel } from "./travel-data";

export function TravelScaffold({
  children,
  ghostLeft,
  ghostRight,
}: {
  children: React.ReactNode;
  ghostLeft: string;
  ghostRight?: string;
}) {
  return (
    <SafeAreaView className="flex-1 bg-[#0B1011]">
      <View className="relative flex-1 overflow-hidden bg-[#111617]">
        <OrbitBackdrop />

        <Text className="absolute left-3 top-1 text-[90px] font-thin leading-[84px] text-white/8">
          {ghostLeft}
        </Text>

        {ghostRight ? (
          <Text className="absolute -right-8 top-16 text-[110px] font-thin leading-[92px] text-white/8">
            {ghostRight}
          </Text>
        ) : null}

        {children}
      </View>
    </SafeAreaView>
  );
}

export function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      className={`rounded-full px-4 py-3 ${
        active ? "bg-white" : "border border-white/12 bg-white/5"
      }`}
      onPress={onPress}
    >
      <Text
        className={`text-sm font-semibold tracking-[1.4px] ${
          active ? "text-[#15120F]" : "text-[#ECE3CF]"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  onAction,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View className="flex-row items-end justify-between gap-4">
      <View className="flex-1">
        <Text className="text-xs uppercase tracking-[3px] text-[#F7D89E]">
          {eyebrow}
        </Text>
        <Text className="mt-2 text-[34px] font-light leading-[36px] text-white">
          {title}
        </Text>
        {description ? (
          <Text className="mt-3 max-w-[520px] text-base leading-7 text-[#D7CCB8]">
            {description}
          </Text>
        ) : null}
      </View>

      {actionLabel && onAction ? (
        <Pressable
          className="rounded-full border border-white/12 bg-white/5 px-4 py-2"
          onPress={onAction}
        >
          <Text className="text-sm font-semibold text-[#ECE3CF]">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function MetricPill({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-4">
      <Text className="text-xs uppercase tracking-[2px] text-[#AD9C7A]">
        {label}
      </Text>
      <Text className="mt-2 text-lg font-semibold text-white">{value}</Text>
    </View>
  );
}

export function HotelCard({
  hotel,
  saved,
  booked,
  onSave,
  onOpen,
  buttonLabel,
  containerClassName = "w-[270px]",
}: {
  hotel: Hotel;
  saved: boolean;
  booked: boolean;
  onSave: () => void;
  onOpen: () => void;
  buttonLabel?: string;
  containerClassName?: string;
}) {
  return (
    <View
      className={`${containerClassName} overflow-hidden rounded-[28px] border border-white/10 bg-[#191E1F]`}
    >
      <ImageBackground
        source={{ uri: hotel.image }}
        resizeMode="cover"
        style={{ height: 180 }}
      >
        <View className="absolute inset-0 bg-black/20" />

        <View className="flex-row items-start justify-between p-4">
          <View className="rounded-full bg-black/25 px-3 py-2">
            <Text className="text-xs uppercase tracking-[2px] text-[#F6E5C0]">
              {hotel.region}
            </Text>
          </View>

          <Pressable
            className="h-11 w-11 items-center justify-center rounded-full bg-black/30"
            onPress={onSave}
          >
            <Ionicons
              color={saved ? "#F7D89E" : "#FFFFFF"}
              name={saved ? "heart" : "heart-outline"}
              size={20}
            />
          </Pressable>
        </View>
      </ImageBackground>

      <View className="gap-4 p-4">
        <View className="flex-row items-start justify-between gap-4">
          <View className="flex-1">
            <Text className="text-[22px] font-medium text-white">
              {hotel.name}
            </Text>
            <View className="mt-2 flex-row items-center gap-2">
              <Ionicons color="#F7D89E" name="location-outline" size={16} />
              <Text className="text-sm text-[#D7CCB8]">
                {hotel.city}, {hotel.country}
              </Text>
            </View>
          </View>

          <View className="items-end">
            <Text className="text-xs uppercase tracking-[2px] text-[#AD9C7A]">
              per night
            </Text>
            <Text className="mt-1 text-lg font-semibold text-white">
              ${hotel.price}
            </Text>
          </View>
        </View>

        <Text className="text-sm leading-6 text-[#D7CCB8]">{hotel.blurb}</Text>

        <View className="flex-row flex-wrap gap-2">
          {hotel.tags.slice(0, 3).map((tag) => (
            <View
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2"
            >
              <Text className="text-xs font-medium text-[#EEE4D0]">{tag}</Text>
            </View>
          ))}
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            <Ionicons color="#F7D89E" name="star" size={16} />
            <Text className="text-sm text-[#EFE5D1]">
              {hotel.rating.toFixed(1)}
            </Text>
            <Text className="text-sm text-[#8F8677]">•</Text>
            <Text className="text-sm text-[#EFE5D1]">{hotel.nightsLabel}</Text>
          </View>

          {booked ? (
            <View className="rounded-full bg-[#F7D89E] px-3 py-2">
              <Text className="text-xs font-semibold text-[#17130F]">
                Booked
              </Text>
            </View>
          ) : null}
        </View>

        <Pressable
          className="rounded-full bg-[#6C5D41] px-4 py-4"
          onPress={onOpen}
        >
          <Text className="text-center text-base font-semibold text-white">
            {buttonLabel ?? "View stay"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function OrbitBackdrop() {
  return (
    <>
      <View
        pointerEvents="none"
        className="absolute left-[-18%] top-[16%] rounded-full border border-white/10"
        style={{ width: "148%", height: 360 }}
      />
      <View
        pointerEvents="none"
        className="absolute left-[-4%] top-[42%] rounded-full border border-white/10"
        style={{ width: "124%", height: 270 }}
      />
      <View
        pointerEvents="none"
        className="absolute right-[-16%] top-[-5%] h-72 w-72 rounded-full border border-white/5"
      />
      <View
        pointerEvents="none"
        className="absolute left-10 top-20 h-2 w-2 rounded-full bg-white/40"
      />
      <View
        pointerEvents="none"
        className="absolute bottom-24 right-12 h-3 w-3 rounded-full bg-[#F8E8B6]/60"
      />
      <View
        pointerEvents="none"
        className="absolute right-[18%] top-[22%] h-2 w-2 rounded-full bg-white/30"
      />
    </>
  );
}
