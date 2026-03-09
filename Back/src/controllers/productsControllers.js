import { ProductSchema } from '../schemas/ProductSchema.js'
import ProductModel from '../models/ProductModel.js'
import { ZodError } from 'zod'
export const createProduct = async (req, res) => {
    try {
        console.log('Cuerpo recibido:', req.body)
        const { name, description, price, stock, imageUrl } =
            ProductSchema.parse(req.body)

        const product = await ProductModel.create({
            name,
            description,
            price,
            stock,
            imageUrl,
        })

        return res
            .status(201)
            .json({ message: 'producto creado exitosamente', product })
    } catch (error) {
        if (error instanceof ZodError) {
            return res
                .status(400)
                .json(error.issues.map((issue) => ({ message: issue.message })))
        }

        return res.status(500).json({ message: 'error al crear el producto' })
    }
}

export const updateProductController = async (req, res) => {
    try {
        // 1. validar los datos con Zod
        const validateData = ProductSchema.partial().parse(req.body)

        // 2. buscar y actualizar el producto
        const updatedProduct = await ProductModel.findByIdAndUpdate(
            req.params.id,
            validateData,
            { new: true, runValidators: true }
        )

        // 3. Manejar el caso de que el producto no exista
        if (!updatedProduct) {
            return res.status(404).json({ message: 'Producto no encontrado' })
        }

        // 4. Devolver producto actualizado
        return res.status(200).json(updatedProduct)
    } catch (error) {
        res.json({ message: 'Error al actualizar producto' })
    }
}

export const getProductById = async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.id)
        return res.status(200).json(product)
    } catch (error) {
        return res.status(500).json({ message: 'error al obtener el producto' })
    }
}

export const getAllProducts = async (req, res) => {
    try {
        const products = await ProductModel.find()
        return res.status(200).json(products)
    } catch (error) {
        return res
            .status(500)
            .json({ message: 'error al obtener los productos' })
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const product = await ProductModel.findByIdAndDelete(req.params.id)
        return res.status(200).json(product)
    } catch (error) {
        return res
            .status(500)
            .json({ message: 'error al eliminar el producto' })
    }
}
