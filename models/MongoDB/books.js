import { User } from './schemas/user.js'

export class BooksModel {
  static async getAll(email) {
    const user = await User.findOne({ email: email })
    console.log(user.books)

    return user.books
  }

  static async getByID({ id, email }) {
    try {
      const user = await User.findOne({ email: email })

      const book = user.books.id(id)
      console.log(book)

      return book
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

    if (user.books.findIndex(
      book => book.title.toLowerCase() === input.title.toLowerCase()
    ) !== -1) return { error: 'The book you are tryng to create already exists' }
    if (user.books.findIndex(
      book => book.poster.toLowerCase() === input.poster.toLowerCase()
    ) !== -1) return { error: 'The book you are tryng to create already exists' }

    try {
      await User.updateOne({ email }, {
        $push: {
          books: {
            rate,
            title,
            poster
          }
        }
      })

    } catch (e) {
      return { error: 'Error trying to create the book' }
    }

    const newUser = await User.findOne({ email })

    const book = newUser.books.find(book => book.title.toLowerCase() === input.title.toLowerCase())
    console.log(book)

    return book
  }

  static async delete({ id, email }) {
    let deletedBook
    try {

      const user = await User.findOne({ email: email })
      deletedBook = user ? user.books.id(id) : null

      if (!deletedBook) return false

      await User.updateOne({ email: email }, {
        $pull: {
          books: { _id: id }
        }
      })
    } catch (e) {
      return false
    }

    return deletedBook
  }

  static async update({ id, input, email }) {
    let updatedBook
    try {
      const user = await User.findOne({ email: email })

      const bookToUpdateIndex = user.books.findIndex(book => book._id.toString() === id)

      if (bookToUpdateIndex === -1) return false

      updatedBook = {
        ...user.books[bookToUpdateIndex]._doc,
        ...input
      }

      user.books[bookToUpdateIndex] = updatedBook

      await user.save()
    } catch (e) {
      return false
    }

    return updatedBook
  }
}
