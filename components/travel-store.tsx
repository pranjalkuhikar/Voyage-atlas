import * as Haptics from "expo-haptics";
import { createContext, useContext, useState } from "react";
import { hotels } from "./travel-data";

type TravelStoreValue = {
  savedIds: string[];
  bookedIds: string[];
  toggleSaved: (hotelId: string) => void;
  bookHotel: (hotelId: string) => void;
  removeBooking: (hotelId: string) => void;
  isSaved: (hotelId: string) => boolean;
  isBooked: (hotelId: string) => boolean;
};

const TravelStoreContext = createContext<TravelStoreValue | null>(null);

function selectionFeedback() {
  void Haptics.selectionAsync().catch(() => {});
}

function successFeedback() {
  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
    () => {}
  );
}

export function TravelProvider({ children }: { children: React.ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([
    "amalfi-sunset-villa",
    "tokyo-skyline-club",
  ]);
  const [bookedIds, setBookedIds] = useState<string[]>(["kyoto-zen-house"]);

  const value: TravelStoreValue = {
    savedIds,
    bookedIds,
    toggleSaved(hotelId) {
      selectionFeedback();
      setSavedIds((current) =>
        current.includes(hotelId)
          ? current.filter((id) => id !== hotelId)
          : [hotelId, ...current]
      );
    },
    bookHotel(hotelId) {
      successFeedback();
      setBookedIds((current) =>
        current.includes(hotelId) ? current : [hotelId, ...current]
      );
    },
    removeBooking(hotelId) {
      selectionFeedback();
      setBookedIds((current) => current.filter((id) => id !== hotelId));
    },
    isSaved(hotelId) {
      return savedIds.includes(hotelId);
    },
    isBooked(hotelId) {
      return bookedIds.includes(hotelId);
    },
  };

  return (
    <TravelStoreContext.Provider value={value}>
      {children}
    </TravelStoreContext.Provider>
  );
}

export function useTravelStore() {
  const context = useContext(TravelStoreContext);

  if (!context) {
    throw new Error("useTravelStore must be used inside TravelProvider");
  }

  return context;
}

export function useSavedHotels() {
  const { savedIds } = useTravelStore();
  return hotels.filter((hotel) => savedIds.includes(hotel.id));
}

export function useBookedHotels() {
  const { bookedIds } = useTravelStore();
  return hotels.filter((hotel) => bookedIds.includes(hotel.id));
}
