import { Router } from "express";
import * as Cart from "../../Controllers/carts/index.js"

const cartRoutes = Router();



cartRoutes.get('/' , Cart.getCartProducts)


cartRoutes.delete('/:id' , Cart.deleteCartProduct)

cartRoutes.post('/create' , Cart.createCartProduct)

export default cartRoutes;