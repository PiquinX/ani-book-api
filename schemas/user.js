import z from 'zod'

const cardSettingsSchema = z.object({
  showRate: z.boolean().optional(),
  showEmissionStatus: z.boolean().optional(),
  showWatchStatus: z.boolean().optional(),
  showWatchDate: z.boolean().optional(),
  showWatchCount: z.boolean().optional(),
  showCreatedAt: z.boolean().optional(),
  showSeasons: z.boolean().optional(),
  alwaysColorPoster: z.boolean().optional()
})

export const validateCardSettings = (object) => {
  return cardSettingsSchema.safeParse(object)
}
