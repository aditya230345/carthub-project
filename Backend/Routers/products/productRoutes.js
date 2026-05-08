import { Router } from "express";
import * as Product from "../../Controllers/products/index.js";

const productRoutes = Router();



productRoutes.get('/' , Product.getProducts)


productRoutes.delete('/:id' , Product.deleteProduct)

productRoutes.post('/create' , Product.createProduct)

productRoutes.patch('/:id' , Product.updatePatchProduct)

productRoutes.put('/:id' , Product.updatePutProduct)


export default productRoutes;