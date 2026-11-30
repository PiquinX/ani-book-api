import mongoose from 'mongoose'

const bookSchema = new mongoose.Schema({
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
  },
  readAt: {
    type: [String],
    default: []
  }
})

export const Book = mongoose.model('Book', bookSchema)
