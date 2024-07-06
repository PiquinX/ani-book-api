import { Router } from 'express'
import { MoviesController } from '../controllers/movies.js'

export function createMoviesRouter ({ moviesModel }) {
  const MoviesRouter = Router()

  const moviesController = new MoviesController({ moviesModel })

  MoviesRouter.get('/:email', moviesController.getAll)

  MoviesRouter.get('/:id/:email', moviesController.getByID)

  MoviesRouter.post('/:email', moviesController.create)

  MoviesRouter.delete('/:id', moviesController.delete)

  MoviesRouter.patch('/:id', moviesController.update)

  return MoviesRouter
}
