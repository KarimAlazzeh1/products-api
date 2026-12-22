import express from 'express';
import productRoutes from './routes/products.js';

const app = express();
const Port = 3000;
app.use(express.json());

app.use("/api/products", productRoutes);

app.listen(Port, () => {
    console.log(`Server is running on http://localhost:${Port}`);
});