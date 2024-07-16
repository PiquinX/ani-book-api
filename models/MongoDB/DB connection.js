import mongoose from "mongoose"

const DB = process.env.MONGO_URI || 'mongodb+srv://sanpiquin:PianoProteico6205@myentertainmentlist.xkk6noc.mongodb.net/?retryWrites=true&w=majority&appName=MyEntertainmentList'

export default async function connectToDB() {
  try {
    await mongoose.connect(DB)

    console.log("Connected to MongoDB.")
  } catch (e){
    console.log(e)
  }
}