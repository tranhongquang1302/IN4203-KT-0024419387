export interface Homestay {
  id: string;
  name: string;
  area: string;
  price: number; // VND per night
  lat: number;
  lng: number;
  desc: string;
}

export type RootStackParamList = {
  Home: { bookedHomestay?: string } | undefined;
  Detail: { homestay: Homestay };
  Booking: { homestay: Homestay };
};
