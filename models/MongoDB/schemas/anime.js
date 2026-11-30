import mongoose from 'mongoose'

export const animeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  poster: {
    type: String,
    required: false
  },
  createdAt: {
    type: String,
    immutable: true,
    default: () => new Date(Date.now()).toString()
  },
  rate: {
    type: [{
      value: String,
      rate: Number
    }],
    default: [{ value: 'season 1', rate: 0 }]
  },
  description: {
    type: String,
    default: ''
  },
  isFinished: {
    type: Boolean,
    required: true,
    default: false
  },
  isWatched: {
    type: Boolean,
    default: false
  },
  watchedAt: {
    type: [String],
    default: []
  }
})

animeSchema.virtual('averageRate').get(function () {
  let rate = 0
  this.rate.forEach(value => {
    rate += value.rate
  })
  return rate / this.rate.length
})

// virtual fields are included in JSON output
animeSchema.set('toJSON', { virtuals: true })
