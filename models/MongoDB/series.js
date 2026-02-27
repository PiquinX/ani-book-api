import { User } from './schemas/user.js'

export class SeriesModel {
  static async getAll(email) {
    const user = await User.findOne({ email: email })

    return user.series
  }

  static async getByID({ id, email }) {
    try {
      const user = await User.findOne({ email: email })

      const serie = user.series.id(id)
      console.log(serie)

      return serie
    } catch (e) {
      return false
    }
  }

  static async create({ input, email }) {
    const {
      rate,
      title,
      poster
    } = input

    const user = await User.findOne({ email: email })

    if (user.series.findIndex(
      serie => serie.title.toLowerCase() === input.title.toLowerCase()
    ) !== -1) return { error: 'The serie you are tryng to create already exists' }
    if (user.series.findIndex(
      serie => serie.poster.toLowerCase() === input.poster.toLowerCase()
    ) !== -1) return { error: 'The serie you are tryng to create already exists' }

    try {
      await User.updateOne({ email }, {
        $push: {
          series: {
            rate,
            title,
            poster
          }
        }
      })

    } catch (e) {
      return { error: 'Error trying to create the Serie' }
    }

    const newUser = await User.findOne({ email })

    const serie = newUser.series.find(serie => serie.title.toLowerCase() === input.title.toLowerCase())
    console.log(serie)

    return serie
  }

  static async delete({ id, email }) {
    let deletedSerie
    try {

      const user = await User.findOne({ email: email })
      deletedSerie = user ? user.series.id(id) : null

      if (!deletedSerie) return false

      await User.updateOne({ email: email }, {
        $pull: {
          series: { _id: id }
        }
      })
    } catch (e) {
      return false
    }

    return deletedSerie
  }

  static async update({ id, input, email }) {
    let updatedSerie
    try {
      const user = await User.findOne({ email: email })

      const serieToUpdateIndex = user.series.findIndex(serie => serie._id.toString() === id)

      if (serieToUpdateIndex === -1) return false

      updatedSerie = {
        ...user.series[serieToUpdateIndex]._doc,
        ...input
      }

      user.series[serieToUpdateIndex] = updatedSerie

      await user.save()
    } catch (e) {
      return false
    }

    return updatedSerie
  }
}
