export interface Comment {
  _id?: string;
  name: string;
  email: string;
  movie_id: string; // store movie_id as ObjectId
  text: string;
  date: Date;
}
