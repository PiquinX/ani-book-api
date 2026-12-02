import mongoose from 'mongoose'
import { animeSchema } from './anime.js';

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
        },
        readAt: {
            type: [String],
            default: []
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
    cardSettings: {
        type: {
            showRate: { type: Boolean, default: true },
            showEmissionStatus: { type: Boolean, default: true },
            showWatchStatus: { type: Boolean, default: true },
            showWatchDate: { type: Boolean, default: true },
            showWatchCount: { type: Boolean, default: true },
            showCreatedAt: { type: Boolean, default: true },
            showSeasons: { type: Boolean, default: false },
            alwaysColorPoster: { type: Boolean, default: false }
        },
        default: () => ({
            showRate: true,
            showEmissionStatus: true,
            showWatchStatus: true,
            showWatchDate: true,
            showWatchCount: true,
            showCreatedAt: true,
            showSeasons: false,
            alwaysColorPoster: false
        })
    }
})

export const User = mongoose.model('User', userSchema);
