// import { BooksModel } from './models/local/books.js'
// import { MoviesModel } from './models/local/movies.js'
// import { SeriesModel } from './models/local/series.js'

// import { BooksModel } from './models/mysql/books.js'
// import { MoviesModel } from './models/mysql/movies.js'
// import { SeriesModel } from './models/mysql/series.js'

import { BooksModel } from '../models/MongoDB/books.js'
import { MoviesModel } from '../models/MongoDB/movies.js'
import { SeriesModel } from '../models/MongoDB/series.js'
import { AnimesModel } from '../models/MongoDB/animes.js'
import { UserModel } from '../models/MongoDB/user.js'

import express, { json } from 'express'
import cors from 'cors'
import { createMoviesRouter } from '../routes/movies.js'
import { createSeriesRouter } from '../routes/series.js'
import { createBooksRouter } from '../routes/books.js'
import { createAnimesRouter } from '../routes/animes.js'
import { createUserRouter } from '../routes/user.js'
import connectToDB from '../models/MongoDB/DB connection.js'
import 'dotenv/config'

const app = express()

app.use(json())
app.use(cors())

app.disable('x-powered-by')

app.get('/', (req, res) => {
  res.send('Express + Vercel + MongoDB API')
})

app.use('/movies', createMoviesRouter({ moviesModel: MoviesModel }))
app.use('/series', createSeriesRouter({ seriesModel: SeriesModel }))
app.use('/books', createBooksRouter({ booksModel: BooksModel }))
app.use('/animes', createAnimesRouter({ animesModel: AnimesModel }))
app.use('/user', createUserRouter({ userModel: UserModel }))

connectToDB()

const PORT = process.env.PORT ?? 777

app.listen(PORT, () => {
  console.log(`Server Listening on Port: http://localhost:${PORT}`)
})

export default app
