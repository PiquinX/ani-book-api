import mongoose from 'mongoose'
import { animeSchema } from './anime.js';

// const animeSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true
//   },
//   poster: {
//     type: String,
//     required: true
//   },
//   createdAt: {
//     type: Date,
//     immutable: true,
//     default: () => Date.now()
//   },
//   rate: [{
//     value: String,
//     rate: Number
//   }],
//   description: {
//     type: String,
//     default: ''
//   },
//   isFinished: {
//     type: Boolean,
//     required: true,
//     default: false
//   }
// });

// animeSchema.virtual('averageRate').get(function () {
//   if (this.rate.length === 0) return 0;
//   const total = this.rate.reduce((sum, r) => sum + r.rate, 0);
//   return total / this.rate.length;
// });

// animeSchema.set('toJSON', { virtuals: true })

const userSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    books: {
        type:[{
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
        }],
        default: []
    },
    animes: {
        type: [animeSchema],
        default: []
    },
    movies: {
        type: [{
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
        }],
        default: []
    },
    series: {
        type: [{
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
        }],
        default: []
    },
})

export const User = mongoose.model('User', userSchema); 