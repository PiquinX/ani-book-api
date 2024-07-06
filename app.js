import { json } from 'express'
import cors from 'cors'
import { createMoviesRouter } from './routes/movies.js'
import { createSeriesRouter } from './routes/series.js'
import { createBooksRouter } from './routes/books.js'
import { createAnimesRouter } from './routes/animes.js'
import { createUserRouter } from './routes/user.js'
import connectToDB from './models/MongoDB/DB connection.js'

export function createApp ({ moviesModel, booksModel, seriesModel, animesModel, userModel, app }) {
  app.use(json())
  app.use(cors())

  app.disable('x-powered-by')

  app.use('/movies', createMoviesRouter({ moviesModel }))
  app.use('/series', createSeriesRouter({ seriesModel }))
  app.use('/books', createBooksRouter({ booksModel }))
  app.use('/animes', createAnimesRouter({ animesModel }))
  app.use('/user', createUserRouter({ userModel }))

  connectToDB()

  const PORT = process.env.PORT ?? 777

  app.listen(PORT, () => {
    console.log(`Server Listening on Port: http://localhost:${PORT}`)
  })
}
