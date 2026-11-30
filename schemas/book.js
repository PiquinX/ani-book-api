import z from 'zod'

const bookSchema = z.object({
  title: z.string(),
  poster: z.string().url(),
  rate: z.number().gt(0).lte(100),
  description: z.string(),
  readAt: z.array(z.string()).optional()
})

// * To create a book
export const validateBook = (object) => {
  return bookSchema.safeParse(object)
}

// ? To modify the book
export const validatePartialBook = (object) => {
  return bookSchema.partial().safeParse(object)
}
