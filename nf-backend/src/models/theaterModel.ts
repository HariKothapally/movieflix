import { connectDB } from "../db/connection";
import { ObjectId } from "mongodb";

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
  _id?: ObjectId;
  location: Location;
  theaterId: number;
}

export const getTheatersCollection = async () => {
  const db = await connectDB();
  return db.collection<Theater>("theaters");
};

export const insertTheater = async (theater: Theater) => {
  const theaters = await getTheatersCollection();
  return theaters.insertOne(theater);
};

export const getTheaterById = async (id: string) => {
  const theaters = await getTheatersCollection();
  return theaters.findOne({ _id: new ObjectId(id) });
};

export const getAllTheaters = async () => {
  const theaters = await getTheatersCollection();
  return theaters.find({}).toArray();
};
