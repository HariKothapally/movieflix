export interface Address {
  city: string;
  state: string;
  street1: string;
  street2?: string | null;
  zipcode: string;
}

export interface Geo {
  coordinates: number[]; // [longitude, latitude]
  type: string; // usually "Point"
}

export interface Location {
  address: Address;
  geo: Geo;
}

export interface Theater {
  _id?: string;
  location: Location;
  theaterId: number;
}
