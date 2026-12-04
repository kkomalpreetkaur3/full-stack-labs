import { Router } from 'express'
import { requireAuth } from '@clerk/express'
import { employeeController } from '../controllers/employeeController'

const router = Router()

router.get('/', employeeController.getEmployees)
router.post('/', requireAuth(), employeeController.createEmployee)

export default router