// import { BooksModel } from './models/local/books.js'
// import { MoviesModel } from './models/local/movies.js'
// import { SeriesModel } from './models/local/series.js'

// import { BooksModel } from './models/mysql/books.js'
// import { MoviesModel } from './models/mysql/movies.js'
// import { SeriesModel } from './models/mysql/series.js'

import { BooksModel } from './models/MongoDB/books.js'
import { MoviesModel } from './models/MongoDB/movies.js'
import { SeriesModel } from './models/MongoDB/series.js'
import { AnimesModel } from './models/MongoDB/animes.js'
import { UserModel } from './models/MongoDB/user.js'
import 'dotenv/config'

import { createApp } from './app.js'

import express from 'express'

const app = express()

createApp({
  moviesModel: MoviesModel,
  seriesModel: SeriesModel,
  booksModel: BooksModel,
  animesModel: AnimesModel,
  userModel: UserModel,
  app
})

export default app
