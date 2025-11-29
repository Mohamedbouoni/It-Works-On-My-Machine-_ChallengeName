import { Request, Response } from 'express'
import { ExampleModel } from '../models/example.model'

export class ExampleController {
    private model: ExampleModel

    constructor() {
        this.model = new ExampleModel()
    }

    getAll = async (_req: Request, res: Response): Promise<void> => {
        try {
            const items = await this.model.findAll()
            res.json({ success: true, data: items })
        } catch (error) {
            res.status(500).json({ success: false, error: 'Internal server error' })
        }
    }

    getById = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params
            const item = await this.model.findById(id)

            if (!item) {
                res.status(404).json({ success: false, error: 'Item not found' })
                return
            }

            res.json({ success: true, data: item })
        } catch (error) {
            res.status(500).json({ success: false, error: 'Internal server error' })
        }
    }

    create = async (req: Request, res: Response): Promise<void> => {
        try {
            const newItem = await this.model.create(req.body)
            res.status(201).json({ success: true, data: newItem })
        } catch (error) {
            res.status(400).json({ success: false, error: 'Bad request' })
        }
    }

    update = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params
            const updatedItem = await this.model.update(id, req.body)

            if (!updatedItem) {
                res.status(404).json({ success: false, error: 'Item not found' })
                return
            }

            res.json({ success: true, data: updatedItem })
        } catch (error) {
            res.status(400).json({ success: false, error: 'Bad request' })
        }
    }

    delete = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params
            const deleted = await this.model.delete(id)

            if (!deleted) {
                res.status(404).json({ success: false, error: 'Item not found' })
                return
            }

            res.json({ success: true, message: 'Item deleted successfully' })
        } catch (error) {
            res.status(500).json({ success: false, error: 'Internal server error' })
        }
    }
}
