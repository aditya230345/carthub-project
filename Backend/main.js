import express from "express"
import cors from "cors"
import connectToDB from "./Database/server.js";
import productRoutes from "./Routers/products/productRoutes.js";
import cartRoutes from "./Routers/cartProducts/cartRoutes.js";

const app = express();
app.use(cors())
app.use(express.json());

app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)


app.get("/", (req, res) => {
  res.send("Server is  running successfully");
});

app.listen(8000, () => {
  connectToDB();
  console.log("Server running on http://localhost:8000");
});