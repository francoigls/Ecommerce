import express from 'express'
import {
    createProduct,
    deleteProduct,
    getAllProducts,
    getProductById,
    updateProductController,
} from '../controllers/productsControllers.js'
const router = express.Router()

//rta public

router.get('/', getAllProducts)

router.get('/:id', getProductById)

//rta protegida-solo admins

router.post('/', createProduct) //crear producto
router.put('/:id', updateProductController)
router.delete('/:id', deleteProduct) //eliminar producto

export default router
