import { Router } from 'express'
import { SeriesController } from '../controllers/series.js'

export function createSeriesRouter ({ seriesModel }) {
  const SeriesRouter = Router()

  const seriesController = new SeriesController({ seriesModel })

  SeriesRouter.get('/:email', seriesController.getAll)

  SeriesRouter.get('/:id/:email', seriesController.getByID)

  SeriesRouter.post('/:email', seriesController.create)

  SeriesRouter.delete('/:id', seriesController.delete)

  SeriesRouter.patch('/:id', seriesController.update)

  return SeriesRouter
}
