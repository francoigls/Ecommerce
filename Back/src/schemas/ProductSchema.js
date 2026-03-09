import z from 'zod'

export const ProductSchema = z.object({
    name: z.string().min(3).max(50),
    description: z.string().min(50).max(500),
    price: z.number().min(0),
    stock: z.number().min(0).int(),
    imageUrl: z.string().url(),
})

export const updateProduct = ProductSchema.partial()
