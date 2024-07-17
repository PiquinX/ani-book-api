import { Router } from 'express'
import { AnimesController } from '../controllers/animes.js'

export function createAnimesRouter ({ animesModel }) {
  const AnimesRouter = Router()

  const animesController = new AnimesController({ animesModel })

  AnimesRouter.get('/:email', animesController.getAll)

  AnimesRouter.get('/:id/:email', animesController.getByID)

  AnimesRouter.post('/:email', animesController.create)

  AnimesRouter.post('/add-list/:email', animesController.addList)

  AnimesRouter.delete('/:id', animesController.delete)

  AnimesRouter.patch('/:id', animesController.update)

  // AnimesRouter.patch('/add-rate/:id', animesController.addRate)

  // AnimesRouter.patch('/remove-rate/:id', animesController.removeRate)

  return AnimesRouter
}
