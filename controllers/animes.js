import { validatePartialAnime, validateAnime, validateAnimeList } from '../schemas/anime.js'

export class AnimesController {
  constructor ({ animesModel }) {
    this.animesModel = animesModel
  }

  getAll = async (req, res) => {
    const { email } = req.params

    const animes = await this.animesModel.getAll(email)

    if (!animes) return res.status(404).send({ errorMessage: 'error 404, Animes not found' })

    return res.send(animes)
  }

  getByID = async (req, res) => {
    const { id, email } = req.params

    const anime = await this.animesModel.getByID({ id, email })

    if (!anime) return res.status(404).json({ errorMessage: 'error 404, Anime not found' })

    return res.json(anime)
  }

  create = async (req, res) => {
    const { email } = req.params
    const result = validateAnime(req.body)

    if (result.error) return res.status(404).send({ errorMessage: result.error.errorMessage })

    const newAnimes = await this.animesModel.create({ input: result.data, email })

    if (newAnimes?.error) {
      return res.status(404).send({
        errorMessage: newAnimes.error
      })
    }

    return res.status(201).send(newAnimes)
  }

  addList = async (req, res) => {
    const { email } = req.params
    const result = validateAnimeList(req.body)

    if (result.error) return res.status(404).send({ errorMessage: result.error.errorMessage })

    const newAnimes = await this.animesModel.addList({ input: result.data, email })

    if (newAnimes?.error) {
      return res.status(404).send({
        errorMessage: newAnimes.error
      })
    }

    return res.status(201).send(newAnimes)
  }

  delete = async (req, res) => {
    const { id } = req.params
    const { email } = req.body

    const deletedAnime = await this.animesModel.delete({ id, email })

    if (deletedAnime === false) {
      return res.status(404).send({
        errorMessage: 'error 404, Anime not found'
      })
    }

    return res.send(deletedAnime)
  }

  update = async (req, res) => {
    const result = validatePartialAnime(req.body.anime)
    const { email } = req.body
    const { id } = req.params

    if (result.error) return res.status(404).json({ errorMessage: result.error.issues[0].message })

    const updatedAnime = await this.animesModel.update({ id, input: result.data, email })

    if (updatedAnime === false) {
      return res.status(404).json({
        errorMessage: 'Error 404, Anime not found'
      })
    }

    return res.send(updatedAnime)
  }

  // addRate = async (req, res) => {
  //   const { id } = req.params

  //   const updatedAnime = await this.animesModel.addRate({ id })

  //   if (updatedAnime === false) {
  //     return res.status(404).json({
  //       errorMessage: 'error 404, Anime not found'
  //     })
  //   }

  //   return res.send(updatedAnime)
  // }

  // removeRate = async (req, res) => {
  //   const result = validateRate(req.body)
  //   const { id } = req.params

  //   if (result.error) return res.status(404).json({ errorMessage: result.error.issues[0].message })

  //   const updatedAnime = await this.animesModel.removeRate({ id, input: result.data })

  //   if (updatedAnime === false) {
  //     return res.status(404).json({
  //       errorMessage: 'error 404, Anime not found'
  //     })
  //   }

  //   return res.send(updatedAnime)
  // }
}
