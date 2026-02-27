import { User } from './schemas/user.js'

export class MoviesModel {
  static async getAll(email) {
    const user = await User.findOne({ email: email })

    return user.movies
  }

  static async getByID({ id, email }) {
    try {
      const user = await User.findOne({ email: email })

      const movie = user.movies.id(id)

      return movie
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

    if (user.movies.findIndex(
      movie => movie.title.toLowerCase() === input.title.toLowerCase()
    ) !== -1) return { error: 'The movie you are tryng to create already exists' }
    if (user.movies.findIndex(
      movie => movie.poster.toLowerCase() === input.poster.toLowerCase()
    ) !== -1) return { error: 'The movie you are tryng to create already exists' }

    try {
      await User.updateOne({ email }, {
        $push: {
          movies: {
            rate,
            title,
            poster
          }
        }
      })

    } catch (e) {
      return { error: 'Error trying to create the movie' }
    }

    const newUser = await User.findOne({ email })

    const movie = newUser.movies.find(movie => movie.title.toLowerCase() === input.title.toLowerCase())
    console.log(movie)

    return movie
  }

  static async delete({ id, email }) {
    let deletedMovie
    try {

      const user = await User.findOne({ email: email })
      deletedMovie = user ? user.movies.id(id) : null

      if (!deletedMovie) return false

      await User.updateOne({ email: email }, {
        $pull: {
          movies: { _id: id }
        }
      })
    } catch (e) {
      return false
    }

    return deletedMovie
  }

  static async update({ id, input, email }) {
    let updatedMovie
    try {
      const user = await User.findOne({ email: email })

      const movieToUpdateIndex = user.movies.findIndex(movie => movie._id.toString() === id)

      if (movieToUpdateIndex === -1) return false

      updatedMovie = {
        ...user.movies[movieToUpdateIndex]._doc,
        ...input
      }

      user.movies[movieToUpdateIndex] = updatedMovie

      await user.save()
    } catch (e) {
      return false
    }

    return updatedMovie
  }
}
