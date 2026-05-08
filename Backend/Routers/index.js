import { Router } from "express";
import productRoutes from "./products/productRoutes";
import cartRoutes from "./cartProducts/cartRoutes";

const routers = Router();

routers.use('/products', productRoutes);
routers.use('/cart', cartRoutes);
