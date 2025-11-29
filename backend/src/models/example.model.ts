export interface ExampleItem {
    id: string
    name: string
    description: string
    createdAt: Date
    updatedAt: Date
}

export class ExampleModel {
    private items: ExampleItem[] = []

    async findAll(): Promise<ExampleItem[]> {
        // In a real application, this would query a database
        return this.items
    }

    async findById(id: string): Promise<ExampleItem | null> {
        const item = this.items.find(item => item.id === id)
        return item || null
    }

    async create(data: Partial<ExampleItem>): Promise<ExampleItem> {
        const newItem: ExampleItem = {
            id: Date.now().toString(),
            name: data.name || '',
            description: data.description || '',
            createdAt: new Date(),
            updatedAt: new Date()
        }

        this.items.push(newItem)
        return newItem
    }

    async update(id: string, data: Partial<ExampleItem>): Promise<ExampleItem | null> {
        const index = this.items.findIndex(item => item.id === id)

        if (index === -1) {
            return null
        }

        this.items[index] = {
            ...this.items[index],
            ...data,
            updatedAt: new Date()
        }

        return this.items[index]
    }

    async delete(id: string): Promise<boolean> {
        const index = this.items.findIndex(item => item.id === id)

        if (index === -1) {
            return false
        }

        this.items.splice(index, 1)
        return true
    }
}
