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
  isFinished: z.boolean(),
  isWatched: z.boolean().optional(),
  watchedAt: z.array(z.string()).optional()
})

const animeListSchema = z.array(z.object({
  title: z.string(),
  poster: z.string().url(),
  rate: z.array(rate),
  description: z.string(),
  isFinished: z.boolean(),
  isWatched: z.boolean(),
  watchedAt: z.array(z.string()),
  createdAt: z.string() 
}).partial())

// * To create a anime
export const validateAnime = (object) => {
  return animeSchema.safeParse(object)
}

export const validateAnimeList = (value) => {
  return animeListSchema.safeParse(value)
}

// ? To modify the anime
export const validatePartialAnime = (object) => {
  return animeSchema.partial().safeParse(object)
}

// export const validateRate = (object) => {
//   return rate.safeParse(object)
// }
