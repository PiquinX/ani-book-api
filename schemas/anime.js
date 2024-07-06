import z from 'zod'

const rate = z.object({
  value: z.string(),
  rate: z.number().gte(0).lte(100)
})

const animeSchema = z.object({
  title: z.string(),
  poster: z.string().url(),
  rate: z.array(rate),
  description: z.string(),
  isFinished: z.boolean()
})

// * To create a anime
export const validateAnime = (object) => {
  return animeSchema.safeParse(object)
}

// ? To modify the anime
export const validatePartialAnime = (object) => {
  return animeSchema.partial().safeParse(object)
}

// export const validateRate = (object) => {
//   return rate.safeParse(object)
// }
