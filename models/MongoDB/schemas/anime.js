import mongoose from 'mongoose'

export const animeSchema = new mongoose.Schema({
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
  rate: [{
    value: String,
    rate: Number
  }],
  description: {
    type: String,
    default: ''
  },
  isFinished: {
    type: Boolean,
    required: true,
    default: false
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
