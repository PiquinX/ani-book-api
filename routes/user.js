import { Router } from 'express'
import { UserController } from '../controllers/user.js'

export function createUserRouter ({ userModel }) {
  const UserRouter = Router()

  const userController = new UserController({ userModel })

  UserRouter.post('', userController.login)
  UserRouter.get('/settings/:email', userController.getSettings)
  UserRouter.patch('/settings/:email', userController.updateSettings)

  return UserRouter
}
