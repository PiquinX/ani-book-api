import { validateBook, validatePartialBook } from '../schemas/book.js'

export class BooksController {
  constructor ({ booksModel }) {
    this.booksModel = booksModel
  }

  getAll = async (req, res) => {
    const { email } = req.params
    
    const books = await this.booksModel.getAll(email)

    if (!books) return res.status(404).json({ errorMessage: 'error 404, books not found' })

    return res.json(books)
  }

  getByID = async (req, res) => {
    const { id, email } = req.params
    
    const book = await this.booksModel.getByID({ id, email })

    if (!book) return res.status(404).json({ errorMessage: 'error 404, book not found' })

    return res.json(book)
  }

  create = async (req, res) => {
    const { email } = req.params
    const result = validateBook(req.body)

    if (result.error) return res.status(404).json({ errorMessage: result.error.issues[0].message })

    const newBooks = await this.booksModel.create({ input: result.data, email })

    if (newBooks.error) {
      return res.status(404).json({
        errorMessage: newBooks.error
      })
    }

    return res.status(201).json(newBooks)
  }

  delete = async (req, res) => {
    const { id } = req.params
    const { email } = req.body

    const deletedBook = await this.booksModel.delete({ id, email })

    if (deletedBook === false) {
      return res.status(404).json({
        errorMessage: 'error 404, book not found'
      })
    }

    return res.json(deletedBook)
  }

  update = async (req, res) => {
    const result = validatePartialBook(req.body.book)
    const { email } = req.body
    const { id } = req.params

    if (result.error) return res.status(404).json({ errorMessage: result.error.issues[0].message })

    const updatedBook = await this.booksModel.update({ id, input: result.data, email })

    if (updatedBook === false) {
      return res.status(404).json({
        errorMessage: 'error 404, book not found'
      })
    }

    return res.send(updatedBook)
  }
}
