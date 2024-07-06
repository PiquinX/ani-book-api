import mongoose from "mongoose"

const DB = 'mongodb+srv://sanpiquin:PianoProteico6205@myentertainmentlist.xkk6noc.mongodb.net/MyEntertainmentList'
// const DB = "mongodb+srv://sanpiquin:PianoProteico6205@myentertainmentlist.xkk6noc.mongodb.net/?appName=MyEntertainmentList&db=MyEntertainmentList"
// const DB = 'mongodb://localhost:27017/FirstSteps'

export default async function connectToDB() {
  try {
    await mongoose.connect(DB)

    console.log("Connected to MongoDB.")
  } catch (e){
    console.log(e)
  }
}