import { validatePartialSerie, validateSerie } from '../schemas/series.js'

export class SeriesController {
  constructor ({ seriesModel }) {
    this.seriesModel = seriesModel
  }

  getAll = async (req, res) => {
    const { email } = req.params

    const series = await this.seriesModel.getAll(email)

    if (!series) return res.status(404).send({ errorMessage: 'error 404, series not found' })

    return res.send(series)
  }

  getByID = async (req, res) => {
    const { id, email } = req.params

    const serie = await this.seriesModel.getByID({ id, email })

    if (!serie) return res.status(404).json({ errorMessage: 'error 404, serie not found' })

    return res.json(serie)
  }

  create = async (req, res) => {
    const { email } = req.params
    const result = validateSerie(req.body)

    if (result.error) return res.status(404).send({ errorMessage: result.error.errorMessage })

    const newSerie = await this.seriesModel.create({ input: result.data, email })

    if (newSerie?.error) {
      return res.status(404).send({
        errorMessage: newSerie.error
      })
    }

    return res.status(201).send(newSerie)
  }

  delete = async (req, res) => {
    const { id } = req.params
    const { email } = req.body

    const deletedSerie = await this.seriesModel.delete({ id, email })

    if (deletedSerie === false) {
      return res.status(404).send({
        errorMessage: 'error 404, serie not found'
      })
    }

    return res.send(deletedSerie)
  }

  update = async (req, res) => {
    const result = validatePartialSerie(req.body.serie)
    const { email } = req.body
    const { id } = req.params

    if (result.error) return res.status(404).json({ errorMessage: result.error.issues[0].message })

    const updatedSerie = await this.seriesModel.update({ id, input: result.data, email })

    if (updatedSerie === false) {
      return res.status(404).json({
        errorMessage: 'error 404, serie not found'
      })
    }

    return res.send(updatedSerie)
  }
}
