import mongoose from "mongoose"
import 'dotenv/config'

const DB = process.env.MONGO_URI

export default async function connectToDB() {
  try {
    await mongoose.connect(DB)

    console.log("Connected to MongoDB.")
  } catch (e) {
    console.log(e)
  }
}