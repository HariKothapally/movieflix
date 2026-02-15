import { connectDB } from "../db/connection";
import { ObjectId } from "mongodb";

export interface Awards {
  nominations: number;
  text: string;
  wins: number;
}

export interface Imdb {
  id: number;
  rating: number | string;
  votes: number | string;
}

export interface Tomatoes {
  boxOffice?: string;
  consensus?: string;
  critic?: {
    meter?: number;
    numReviews: number;
    rating?: number;
  };
  dvd?: Date;
  fresh?: number;
  lastUpdated: Date;
  production?: string;
  rotten?: number;
  viewer: {
    meter?: number;
    numReviews: number;
    rating?: number;
  };
  website?: string;
}

export interface Movie {
  _id?: ObjectId;
  title: string;
  year: number | string;
  type: string;
  awards: Awards;
  imdb: Imdb;
  lastupdated: string;
  num_mflix_comments: number;
  cast?: string[];
  countries?: string[];
  directors?: string[];
  fullplot?: string;
  genres?: string[];
  languages?: string[];
  metacritic?: number;
  plot?: string;
  poster?: string;
  rated?: string;
  released?: Date;
  runtime?: number;
  tomatoes?: Tomatoes;
  writers?: string[];
}

export const getMoviesCollection = async () => {
  const db = await connectDB();
  return db.collection<Movie>("movies");
};

export const insertMovie = async (movie: Movie) => {
  const movies = await getMoviesCollection();
  return movies.insertOne(movie);
};

export const getMovieById = async (id: string) => {
  const movies = await getMoviesCollection();
  return movies.findOne({ _id: new ObjectId(id) });
};

export const getAllMovies = async () => {
  const movies = await getMoviesCollection();
  return movies.find({}).limit(20).toArray();
};

export const getFilteredMovies = async (
  year?: number | string,
  genres?: string,
  minRating?: number,
) => {
  const movies = await getMoviesCollection();
  const conditions: any[] = [];

  if (year !== undefined) {
    conditions.push({ $or: [{ year: Number(year) }, { year: String(year) }] });
  }

  if (genres !== undefined && genres.trim() !== "") {
    conditions.push({ genres: { $regex: genres, $options: "i" } });
  }

  if (
    minRating !== undefined &&
    typeof minRating === "number" &&
    !isNaN(minRating)
  ) {
    conditions.push({ "imdb.rating": { $gt: minRating } });
  }

  // Combine all active conditions with an implicit $and
  const finalQuery = conditions.length > 0 ? { $and: conditions } : {};

  return movies
    .find(finalQuery)
    .limit(250)
    .sort({ "imdb.rating": -1 })
    .toArray();
};
