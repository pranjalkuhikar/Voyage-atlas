export type Region = "All" | "Japan" | "USA" | "Europe";
export type Mood = "Zen" | "City" | "Coast" | "Snow";

export type Hotel = {
  id: string;
  name: string;
  city: string;
  country: string;
  region: Exclude<Region, "All">;
  price: number;
  rating: number;
  image: string;
  blurb: string;
  nightsLabel: string;
  mood: Mood;
  tags: string[];
  perks: string[];
};

export const regions: Region[] = ["All", "Japan", "USA", "Europe"];
export const moods: Mood[] = ["Zen", "City", "Coast", "Snow"];

export const hotels: Hotel[] = [
  {
    id: "kyoto-zen-house",
    name: "Kyoto Zen House",
    city: "Kyoto",
    country: "Japan",
    region: "Japan",
    price: 240,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80",
    blurb:
      "Tatami suites, cedar baths, and lantern-lit walks near Gion at dusk.",
    nightsLabel: "3 nights",
    mood: "Zen",
    tags: ["Temple walks", "Private onsen", "Breakfast"],
    perks: ["Late tea service", "Garden view", "Pick-up included"],
  },
  {
    id: "tokyo-skyline-club",
    name: "Tokyo Skyline Club",
    city: "Tokyo",
    country: "Japan",
    region: "Japan",
    price: 320,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
    blurb:
      "A high-rise stay for neon nights, hidden bars, and smooth city transfers.",
    nightsLabel: "2 nights",
    mood: "City",
    tags: ["City views", "Night dining", "Fast transfer"],
    perks: ["Rooftop lounge", "Late check-out", "Metro pass"],
  },
  {
    id: "noho-house-new-york",
    name: "NoHo House",
    city: "New York",
    country: "USA",
    region: "USA",
    price: 410,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",
    blurb:
      "Loft-style rooms, downtown galleries, and a curated city guide built in.",
    nightsLabel: "4 nights",
    mood: "City",
    tags: ["Downtown loft", "Gallery pass", "Late brunch"],
    perks: ["Airport car", "Speakeasy list", "Fast wifi"],
  },
  {
    id: "big-sur-cliff-lodge",
    name: "Big Sur Cliff Lodge",
    city: "Big Sur",
    country: "USA",
    region: "USA",
    price: 360,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    blurb:
      "Ocean air, dramatic drives, and quiet decks built for sunset dinners.",
    nightsLabel: "3 nights",
    mood: "Coast",
    tags: ["Ocean edge", "Scenic drive", "Fireplace"],
    perks: ["Sunset dinner", "Private deck", "Spa session"],
  },
  {
    id: "amalfi-sunset-villa",
    name: "Amalfi Sunset Villa",
    city: "Amalfi",
    country: "Italy",
    region: "Europe",
    price: 520,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    blurb:
      "Cliffside suites, lemon gardens, and boat-day planning from your terrace.",
    nightsLabel: "5 nights",
    mood: "Coast",
    tags: ["Boat day", "Lemon garden", "Sea terrace"],
    perks: ["Boat transfer", "Breakfast terrace", "Beach kit"],
  },
  {
    id: "zermatt-snow-chalet",
    name: "Zermatt Snow Chalet",
    city: "Zermatt",
    country: "Switzerland",
    region: "Europe",
    price: 470,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
    blurb:
      "A quiet alpine base with warm interiors, ski mornings, and mountain air.",
    nightsLabel: "4 nights",
    mood: "Snow",
    tags: ["Mountain train", "Warm lounge", "Ski access"],
    perks: ["Lift tickets", "Sauna access", "Hot chocolate bar"],
  },
];

export function getHotelsForRegion(region: Region) {
  if (region === "All") {
    return hotels;
  }

  return hotels.filter((hotel) => hotel.region === region);
}

export function getHotelById(id: string) {
  return hotels.find((hotel) => hotel.id === id);
}
