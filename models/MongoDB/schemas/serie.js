import mongoose from 'mongoose'

const serieSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true
    },
    poster: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      immutable: true,
      default: () => Date.now()
    },
    rate: Number,
    description: {
      type: String,
      default: ''
    }
  })

export const Serie = mongoose.model('Serie', serieSchema)
