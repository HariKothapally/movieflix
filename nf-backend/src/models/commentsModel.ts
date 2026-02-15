import { connectDB } from "../db/connection";
import { ObjectId } from "mongodb";

export interface Comment {
  name: string;
  email: string;
  movie_id: ObjectId; // store movie_id as ObjectId
  text: string;
  date: Date;
}

export const getCommentsCollection = async () => {
  const db = await connectDB();
  return db.collection<Comment>("comments");
};

// Insert a new comment
export const insertComment = async (comment: Comment) => {
  const comments = await getCommentsCollection();
  return comments.insertOne(comment);
};

// Get all comments for a movie
export const getCommentsByMovie = async (movieId: string) => {
  const comments = await getCommentsCollection();
  return comments.find({ movie_id: new ObjectId(movieId) }).toArray();
};

export const getAllComments = async () => {
  // const comments = await getCommentsCollection();
  // return comments.find().toArray();
  let collectionNamesList = [];
  const db = await connectDB();
  const collectionNames = db.listCollections({}, { nameOnly: true });
  for await (const doc of collectionNames) {
    collectionNamesList.push(doc);
  }

  return collectionNamesList;
};
