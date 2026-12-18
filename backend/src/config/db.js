import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDb() {
  try {
    await mongoose.connect(env.mongoUri, { dbName: env.dbName });
  } catch (err) {
    // Never print the connection string: it contains the database password.
    throw new Error(`Could not connect to MongoDB: ${err.message.replace(/mongodb(\+srv)?:\/\/\S+/g, '[hidden]')}`);
  }
}
