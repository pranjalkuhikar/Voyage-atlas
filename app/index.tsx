import { StatusBar } from "expo-status-bar";
import {
  ImageBackground,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const destinationCards = [
  {
    title: "Cappadocia",
    subtitle: "Balloon sunrise",
    price: "$820",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Tromso",
    subtitle: "Aurora retreat",
    price: "$960",
    image:
      "https://images.unsplash.com/photo-1517821365201-7734f463f76f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Marrakech",
    subtitle: "Riad evenings",
    price: "$740",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=80",
  },
];

const vibes = [
  { label: "Sunrise", active: false },
  { label: "Golden", active: true },
  { label: "Calm", active: false },
  { label: "Night", active: false },
];

function OrbitLines() {
  return (
    <>
      <View
        pointerEvents="none"
        className="absolute left-[-18%] top-[20%] rounded-full border border-white/10"
        style={{ width: "140%", height: 340 }}
      />
      <View
        pointerEvents="none"
        className="absolute left-[-8%] top-[44%] rounded-full border border-white/10"
        style={{ width: "122%", height: 250 }}
      />
      <View
        pointerEvents="none"
        className="absolute right-[-18%] top-[-10%] h-72 w-72 rounded-full border border-white/5"
      />
      <View
        pointerEvents="none"
        className="absolute bottom-16 left-10 h-3 w-3 rounded-full bg-[#F8E8B6]/60"
      />
      <View
        pointerEvents="none"
        className="absolute left-[12%] top-20 h-2 w-2 rounded-full bg-white/40"
      />
      <View
        pointerEvents="none"
        className="absolute right-[18%] top-14 h-3 w-3 rounded-full bg-white/30"
      />
      <View
        pointerEvents="none"
        className="absolute right-[10%] top-[32%] h-2 w-2 rounded-full bg-[#F8E8B6]/70"
      />
    </>
  );
}

function FloatingChip({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <View
      className={`rounded-full px-4 py-2 ${
        dark ? "border border-white/10 bg-black/25" : "bg-white"
      }`}
    >
      <Text
        className={`text-xs font-semibold tracking-[1.5px] ${
          dark ? "text-white" : "text-[#1A1712]"
        }`}
      >
        {label}
      </Text>
    </View>
  );
}

function PhoneShell({
  children,
  width,
}: {
  children: React.ReactNode;
  width: number;
}) {
  return (
    <View
      className="overflow-hidden rounded-[42px] border border-white/10 bg-[#2A261E]/90 p-3"
      style={{
        width,
        shadowColor: "#000000",
        shadowOpacity: 0.35,
        shadowRadius: 30,
        shadowOffset: { width: 0, height: 24 },
        elevation: 16,
      }}
    >
      <View className="overflow-hidden rounded-[34px] bg-[#5A513B]">
        {children}
      </View>
    </View>
  );
}

function TopDeviceBar() {
  return (
    <View className="flex-row items-center justify-between px-5 pt-4">
      <Text className="text-sm font-semibold text-white">19:27</Text>

      <View className="flex-row items-center gap-1.5">
        <View className="h-2 w-1 rounded-full bg-white" />
        <View className="h-3 w-1 rounded-full bg-white" />
        <View className="h-4 w-1 rounded-full bg-white" />
        <View className="h-2 w-3 rounded-sm border border-white" />
      </View>
    </View>
  );
}

function IconCircle({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <View className="items-center gap-3">
      <View
        className={`h-16 w-16 items-center justify-center rounded-full ${
          active ? "bg-white" : "border border-white/12 bg-white/10"
        }`}
      >
        <Text
          className={`text-xs font-semibold ${
            active ? "text-[#14110D]" : "text-white"
          }`}
        >
          {label.slice(0, 2)}
        </Text>
      </View>
      <Text className="text-sm text-[#ECE3CF]">{label}</Text>
    </View>
  );
}

function IntroPhone({ width }: { width: number }) {
  return (
    <PhoneShell width={width}>
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
        }}
        resizeMode="cover"
        blurRadius={1}
        style={{ minHeight: 640, justifyContent: "space-between" }}
      >
        <View className="absolute inset-0 bg-[#1B160F]/45" />
        <TopDeviceBar />

        <View className="px-5 pt-4">
          <View className="flex-row items-center justify-between">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-white/12">
              <Text className="text-2xl text-white">{`<`}</Text>
            </View>
            <View className="h-14 w-14 items-center justify-center rounded-full bg-white">
              <Text className="text-2xl text-[#17130E]">{`>`}</Text>
            </View>
          </View>

          <View className="mt-10 items-end">
            <View className="rounded-full bg-black/30 px-4 py-2">
              <Text className="text-sm tracking-[3px] text-white">....</Text>
            </View>
          </View>

          <View className="mt-20 self-start rounded-[28px] bg-white px-4 py-3">
            <Text className="text-sm font-semibold leading-5 text-[#1D1812]">
              Curated routes,
            </Text>
            <Text className="text-sm font-semibold leading-5 text-[#1D1812]">
              better mornings
            </Text>
          </View>

          <View className="mt-32 self-end rounded-full border border-white/10 bg-[#85765A]/75 px-5 py-4">
            <Text className="text-right text-sm font-medium leading-6 text-white">
              Stay longer,
            </Text>
            <Text className="text-right text-sm font-medium leading-6 text-white">
              move slower
            </Text>
          </View>
        </View>

        <View className="px-5 pb-5">
          <Text className="text-[54px] font-light leading-[58px] text-white">
            Travel,
          </Text>
          <Text className="text-[54px] font-light leading-[58px] text-white">
            beautifully
          </Text>
          <Text className="mt-3 max-w-[260px] text-sm leading-6 text-[#EFE6D5]">
            Find stays, routes, and slow-living escapes designed for golden
            hour arrival.
          </Text>

          <View className="mt-5 flex-row items-center gap-3 rounded-full bg-[#6A5C42]/85 px-4 py-3">
            <Text className="flex-1 text-lg font-medium text-white">
              Get Started
            </Text>
            <View className="h-14 w-14 items-center justify-center rounded-full bg-white">
              <Text className="text-2xl text-[#1C1812]">✓</Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </PhoneShell>
  );
}

function DiscoveryPhone({ width }: { width: number }) {
  return (
    <PhoneShell width={width}>
      <View className="min-h-[640px] bg-[#8B7A5B]">
        <ImageBackground
          source={{
            uri: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80",
          }}
          resizeMode="cover"
          style={{ height: 220 }}
        >
          <View className="absolute inset-0 bg-[#18130D]/35" />
          <TopDeviceBar />
        </ImageBackground>

        <View className="mt-[-24px] rounded-t-[36px] bg-[#B7AD96]/70 px-5 pb-5 pt-4">
          <View className="mb-4 items-center">
            <View className="h-1.5 w-20 rounded-full bg-white/80" />
          </View>

          <Text className="text-[48px] font-light leading-[50px] text-white">
            Choose your
          </Text>
          <Text className="text-[48px] font-light leading-[50px] text-white">
            journey
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-5"
          >
            <View className="flex-row gap-3 pr-4">
              {destinationCards.map((card, index) => (
                <View
                  key={card.title}
                  className="w-44 overflow-hidden rounded-[24px] bg-[#F5EFDF]"
                >
                  <ImageBackground
                    source={{ uri: card.image }}
                    resizeMode="cover"
                    style={{ height: 116 }}
                  >
                    <View className="absolute inset-0 bg-black/10" />
                    <View className="px-3 pt-3">
                      <View className="h-6 w-6 items-center justify-center rounded-full bg-[#F8D89E]">
                        <Text className="text-[10px] text-[#2A2419]">
                          {index + 1}
                        </Text>
                      </View>
                    </View>
                  </ImageBackground>

                  <View className="px-3 pb-4 pt-3">
                    <Text className="text-base font-semibold text-[#1D1812]">
                      {card.title}
                    </Text>
                    <Text className="mt-1 text-sm text-[#6D634F]">
                      {card.subtitle}
                    </Text>
                    <View className="mt-3 flex-row items-center justify-between">
                      <Text className="text-xs uppercase tracking-[1.4px] text-[#AD9A78]">
                        4 Nights
                      </Text>
                      <Text className="text-sm font-semibold text-[#1D1812]">
                        {card.price}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>

          <View className="mt-5 rounded-[28px] bg-[#4B4130]/88 px-4 py-4">
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-medium text-white">
                Tonight's route
              </Text>
              <Text className="text-sm text-[#F4DBA9]">3 stops</Text>
            </View>

            <View className="mt-4 h-52 overflow-hidden rounded-[24px] border border-white/10 bg-[#322B20]">
              <View className="absolute left-8 top-10 h-3 w-3 rounded-full bg-[#F8E0B3]" />
              <View className="absolute left-[45%] top-[38%] h-3 w-3 rounded-full bg-[#D7F0C5]" />
              <View className="absolute right-10 bottom-12 h-3 w-3 rounded-full bg-[#F2B8E1]" />

              <View className="absolute left-9 top-11 h-24 w-24 rounded-full border border-white/10" />
              <View className="absolute right-8 top-8 h-32 w-40 rounded-[30px] border border-white/10" />
              <View className="absolute bottom-5 left-6 right-6 h-px bg-white/10" />
              <View className="absolute left-[20%] top-[28%] h-px w-[46%] rotate-[16deg] bg-white/20" />
              <View className="absolute left-[38%] top-[42%] h-px w-[34%] rotate-[-20deg] bg-white/20" />

              <View className="absolute bottom-4 left-4 rounded-full bg-black/25 px-3 py-2">
                <Text className="text-xs font-medium text-[#F6E5C0]">
                  Stay
                </Text>
              </View>
              <View className="absolute bottom-4 left-[42%] rounded-full bg-black/25 px-3 py-2">
                <Text className="text-xs font-medium text-[#F6E5C0]">
                  Dinner
                </Text>
              </View>
              <View className="absolute bottom-4 right-4 rounded-full bg-black/25 px-3 py-2">
                <Text className="text-xs font-medium text-[#F6E5C0]">
                  Viewpoint
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </PhoneShell>
  );
}

function PlannerPhone({ width }: { width: number }) {
  return (
    <PhoneShell width={width}>
      <View className="min-h-[640px] bg-[#5F543D] px-5 pb-5">
        <TopDeviceBar />

        <View className="mt-5 flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-[#F7E6B8]">
              <Text className="text-lg font-semibold text-[#1C1812]">AN</Text>
            </View>
            <View>
              <Text className="text-2xl font-semibold text-white">Hi, Anya</Text>
              <Text className="mt-1 text-base text-[#E9DEC4]">
                welcome back
              </Text>
            </View>
          </View>

          <View className="h-14 w-14 items-center justify-center rounded-full bg-white">
            <Text className="text-lg text-[#1D1812]">•</Text>
          </View>
        </View>

        <Text className="mt-8 text-[50px] font-light leading-[52px] text-white">
          Pick your
        </Text>
        <Text className="text-[50px] font-light leading-[52px] text-white">
          next mood
        </Text>

        <View className="mt-6 flex-row gap-3">
          <FloatingChip label="All" dark />
          <FloatingChip label="Coastal" />
          <FloatingChip label="Desert" dark />
        </View>

        <View className="mt-6 rounded-[28px] bg-black/15 p-4">
          <Text className="text-lg font-medium text-white">Styles</Text>
          <View className="mt-5 flex-row justify-between">
            {vibes.map((vibe) => (
              <IconCircle
                key={vibe.label}
                label={vibe.label}
                active={vibe.active}
              />
            ))}
          </View>
        </View>

        <View className="mt-6 rounded-[28px] bg-[#2D271D]/85 p-4">
          <Text className="text-[17px] font-medium text-white">
            1 Escape ready
          </Text>

          <View className="mt-4 flex-row items-center gap-4 rounded-[24px] bg-[#3A3226] p-4">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-white">
              <Text className="text-lg text-[#1B1711]">✈</Text>
            </View>

            <View className="flex-1">
              <Text className="text-2xl font-medium text-white">
                Amalfi Coast
              </Text>
              <Text className="mt-1 text-base text-[#D7CAB1]">
                5 days, boutique stay
              </Text>
            </View>

            <View className="items-end">
              <Text className="text-sm text-[#F6D89F]">from</Text>
              <Text className="mt-1 text-lg font-semibold text-white">
                $1,240
              </Text>
            </View>
          </View>

          <View className="mt-4 rounded-[22px] bg-white px-3 py-3">
            <View className="flex-row items-center gap-3">
              <View className="h-8 w-14 rounded-full bg-[#F3D392]" />
              <View className="h-1.5 flex-1 rounded-full bg-[#D8D1C5]" />
              <View className="h-1.5 w-8 rounded-full bg-[#D8D1C5]" />
            </View>
          </View>
        </View>
      </View>
    </PhoneShell>
  );
}

export default function Index() {
  const { width } = useWindowDimensions();
  const isWide = width >= 1180;
  const isTablet = width >= 760;
  const stagePadding = isWide ? 28 : 18;
  const phoneWidth = isWide ? 320 : isTablet ? 330 : Math.min(width - 58, 360);
  const backdropSize = isWide ? 240 : isTablet ? 180 : 92;

  return (
    <SafeAreaView className="flex-1 bg-[#0B1011]">
      <StatusBar style="light" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: isWide ? 28 : 14,
          paddingVertical: 18,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[#111617]"
          style={{ padding: stagePadding }}
        >
          <OrbitLines />

          <Text
            className="absolute left-4 top-1 font-thin text-white/10"
            style={{ fontSize: backdropSize, lineHeight: backdropSize * 0.9 }}
          >
            Voyage
          </Text>

          <Text
            className="absolute -right-10 top-16 font-thin text-white/10"
            style={{
              fontSize: isWide ? 210 : isTablet ? 140 : 84,
              lineHeight: isWide ? 170 : isTablet ? 118 : 72,
            }}
          >
            Drift
          </Text>

          <View className={isWide ? "flex-row items-start justify-between" : ""}>
            <View className="max-w-[520px]">
              <Text className="text-xs uppercase tracking-[4px] text-[#F7D89E]">
                Travel UI Concept
              </Text>
              <Text className="mt-4 text-[42px] font-light leading-[44px] text-white">
                Slow journeys,
              </Text>
              <Text className="text-[42px] font-light leading-[44px] text-white">
                premium mood
              </Text>
              <Text className="mt-4 max-w-[460px] text-base leading-7 text-[#DAD1C1]">
                A warmer, more cinematic direction inspired by your references:
                glassy cards, oversized type, olive-gold color, and travel-first
                storytelling.
              </Text>
            </View>

            <View className={isWide ? "items-end" : "mt-6"}>
              <View className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <Text className="text-xs uppercase tracking-[3px] text-[#EEE2C8]">
                  Mobile first showcase
                </Text>
              </View>
            </View>
          </View>

          <View
            className={
              isWide
                ? "mt-10 flex-row items-start justify-center gap-7"
                : "mt-8 items-center gap-6"
            }
          >
            <IntroPhone width={phoneWidth} />
            <DiscoveryPhone width={phoneWidth} />
            <PlannerPhone width={phoneWidth} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
