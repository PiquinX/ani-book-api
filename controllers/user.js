import { validateCardSettings } from '../schemas/user.js'

export class UserController {
  constructor ({ userModel }) {
    this.userModel = userModel
  }

  login = async (req, res) => {
    const {
      id,
      email,
      name,
      image
    } = req.body
    const user = await this.userModel.login({ id, email, name, image })

    if (!user) return res.status(404).json({ errorMessage: 'error 404, user error' })

    return res.json(user)
  }

  getSettings = async (req, res) => {
    const { email } = req.params
    const settings = await this.userModel.getSettings(email)

    if (!settings) return res.status(404).json({ errorMessage: 'error 404, user not found' })

    return res.json(settings)
  }

  updateSettings = async (req, res) => {
    const { email } = req.params
    const result = validateCardSettings(req.body.cardSettings ?? req.body)

    if (result.error) {
      return res.status(400).json({ errorMessage: result.error.issues[0].message })
    }

    const updated = await this.userModel.updateSettings({ email, cardSettings: result.data })

    if (!updated) return res.status(404).json({ errorMessage: 'error 404, user not found' })

    return res.json(updated)
  }
}
