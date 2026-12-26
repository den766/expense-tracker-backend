import { MongoClient } from "mongodb";

let client;

export async function connectDB() {
  const URI = process.env.MONGODB_URI;
  if (!URI) {
    throw new Error("MONGODB_URI is missing from environment variables");
  }

  client = new MongoClient(URI);

  await client.connect();
  console.log("MongoDB connected successfully");
  return client.db();
}
