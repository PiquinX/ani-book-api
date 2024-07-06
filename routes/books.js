import { Router } from 'express'
import { BooksController } from '../controllers/books.js'

export function createBooksRouter ({ booksModel }) {
  const BooksRouter = Router()

  const booksController = new BooksController({ booksModel })

  BooksRouter.get('/:email', booksController.getAll)

  BooksRouter.get('/:id/:email', booksController.getByID)

  BooksRouter.post('/:email', booksController.create)

  BooksRouter.delete('/:id', booksController.delete)

  BooksRouter.patch('/:id', booksController.update)

  return BooksRouter
}
