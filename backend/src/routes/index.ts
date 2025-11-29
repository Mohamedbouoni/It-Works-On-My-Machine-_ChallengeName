import { Router } from 'express'
import exampleRoutes from './exampleRoutes'

const router = Router()

// Mount routes
router.use('/example', exampleRoutes)

// Default route
router.get('/', (_req, res) => {
    res.json({
        message: 'Welcome to the API! It works on my machine™',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            example: '/api/example'
        }
    })
})

export default router
