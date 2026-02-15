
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
  _id?: string;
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
