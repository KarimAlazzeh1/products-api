import express from "express";

const productRoutes = express.Router();

let products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 }
];

productRoutes.get("/", (req, res) => {
    res.json(products);
});

productRoutes.post("/", (req, res) => {
    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price
    };

    products.push(newProduct);

    res.status(201).json(products);
});

productRoutes.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    products = products.filter(product => product.id !== id);

    res.status(200).json({ message: "Product deleted" });
});

export default productRoutes;