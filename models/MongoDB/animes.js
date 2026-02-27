import { User } from './schemas/user.js'

export class AnimesModel {
  static async getAll(email) {
    const user = await User.findOne({ email: email })

    return user.animes
  }

  static async getByID({ id, email }) {
    try {
      const user = await User.findOne({ email: email })

      const anime = user.animes.id(id)

      return anime
    } catch (e) {
      return false
    }
  }

  static async create({ input, email }) {
    const user = await User.findOne({ email: email })

    if (user.animes.findIndex(
      anime => anime.title.toLowerCase() === input.title.toLowerCase()
    ) !== -1) return { error: 'The anime you are tryng to create already exists' }
    if (user.animes.findIndex(
      anime => anime.poster.toLowerCase() === input.poster.toLowerCase()
    ) !== -1) return { error: 'The anime you are tryng to create already exists' }

    try {
      await User.updateOne({ email }, {
        $push: {
          animes: {
            ...input
          }
        }
      })

    } catch (e) {
      return { error: 'Error trying to create the anime' }
    }

    const newUser = await User.findOne({ email })

    const anime = newUser.animes.find(anime => anime.title.toLowerCase() === input.title.toLowerCase())

    return anime
  }

  static async addList({ input, email }) {
    try {
      await User.updateOne({ email }, {
        $push: {
          animes: { $each: input }
        }
      })

    } catch (e) {
      return { error: 'Error trying to add the anime list' }
    }

    const newUser = await User.findOne({ email })

    return newUser.animes
  }



  static async delete({ id, email }) {
    let deletedAnime
    try {

      const user = await User.findOne({ email: email })
      deletedAnime = user ? user.animes.id(id) : null

      if (!deletedAnime) return false

      await User.updateOne({ email: email }, {
        $pull: {
          animes: { _id: id }
        }
      })
    } catch (e) {
      return false
    }

    return deletedAnime
  }

  static async update({ id, input, email }) {
    let updatedAnime
    try {
      const user = await User.findOne({ email: email })

      const animeToUpdateIndex = user.animes.findIndex(anime => anime._id.toString() === id)

      if (animeToUpdateIndex === -1) return false

      console.log(input)

      updatedAnime = {
        ...user.animes[animeToUpdateIndex]._doc,
        ...input
      }

      user.animes[animeToUpdateIndex] = updatedAnime

      await user.save()
    } catch (e) {
      return false
    }

    return updatedAnime
  }

  // static async addRate ({ id }) {
  //   try {
  //     await Anime.updateOne({ _id: id }, {
  //       $push: {
  //         rate: {
  //           rate: 0,
  //           value: ''
  //         }
  //       }
  //     })
  //   } catch (e) {
  //     return false
  //   }

  //   const updatedAnime = await Anime.findOne({ _id: id })

  //   return updatedAnime
  // }

  // static async removeRate ({ id, input }) {
  //   try {
  //     await Anime.updateOne({ _id: id }, {
  //       $pull: {
  //         rate: input
  //       }
  //     })
  //   } catch (e) {
  //     return false
  //   }

  //   const updatedAnime = await Anime.findOne({ _id: id })

  //   return updatedAnime
  // }
}
