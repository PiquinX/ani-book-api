import { User } from './schemas/user.js' 

export class UserModel {
  static async login ({ id, email, name, image }) {
    console.log({ id, email, name, image })
    const user = await User.findOne({ id })

    if (!user) {
        await User.create({
            id,
            name,
            email,
            image
        })
    } else {
      await User.updateOne({ id }, {
        $set: {
          name,
          image
        }
      })
    }
  }
}
