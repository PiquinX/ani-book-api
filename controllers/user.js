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
}