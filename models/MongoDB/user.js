import { User } from './schemas/user.js'

const DEFAULT_CARD_SETTINGS = {
  showRate: true,
  showEmissionStatus: true,
  showWatchStatus: true,
  showWatchDate: true,
  showWatchCount: true,
  showCreatedAt: true,
  showSeasons: false,
  alwaysColorPoster: false
}

export class UserModel {
  static async login ({ id, email, name, image }) {
    console.log({ id, email, name, image })
    const user = await User.findOne({ email })

    if (!user) {
      await User.create({
        id,
        name,
        email,
        image
      })
    } else {
      await User.updateOne({ email }, {
        $set: {
          name,
          image
        }
      })
    }
  }

  static async getSettings (email) {
    try {
      const user = await User.findOne({ email })
      if (!user) return null
      const saved = user.cardSettings ? user.cardSettings.toObject?.() ?? user.cardSettings : {}
      return {
        ...DEFAULT_CARD_SETTINGS,
        ...saved
      }
    } catch (e) {
      return null
    }
  }

  static async updateSettings ({ email, cardSettings }) {
    try {
      const user = await User.findOne({ email })
      if (!user) return null

      const current = user.cardSettings ? user.cardSettings.toObject?.() ?? user.cardSettings : {}
      const merged = {
        ...DEFAULT_CARD_SETTINGS,
        ...current,
        ...cardSettings
      }

      user.cardSettings = merged
      await user.save()

      return merged
    } catch (e) {
      return null
    }
  }
}
