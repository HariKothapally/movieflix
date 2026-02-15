import { connectDB } from "../db/connection";

export interface User {
  name: string;
  email: string;
  password: string;
}

export const getUserCollection = async () => {
  const db = await connectDB();
  return db.collection<User>("users");
};

export const findUserByEmail = async (email: string) => {
  const users = await getUserCollection();
  return users.findOne({ email });
};

export const insertUser = async (user: User) => {
  const users = await getUserCollection();
  const result = await users.insertOne(user);
  return result;
};
