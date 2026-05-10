import { Router } from "express";
import { Product } from "../models/Product";

const router = Router();

const products: Product[] = [

    {
        id: "1",
        name: "Mouse Gamer",
        price: 120000,
        stock: 15
    },

    {
        id: "2",
        name: "Teclado Mecánico",
        price: 250000,
        stock: 8
    }

];


// GET - todos los productos
router.get("/", (req, res) => {

    res.json({
        success: true,
        data: products
    });

});


// GET - producto por ID
router.get("/:id", (req, res) => {

    const product = products.find(
        p => p.id === req.params.id
    );

    if (!product) {

        return res.status(404).json({
            success: false,
            message: "Producto no encontrado"
        });

    }

    res.json({
        success: true,
        data: product
    });

});


// POST - crear producto
router.post("/", (req, res) => {

    const { name, price, stock } = req.body;


    if (!name || price === undefined || stock === undefined) {

        return res.status(400).json({
            success: false,
            message: "Datos inválidos"
        });

    }


    const newProduct: Product = {

        id: Date.now().toString(),
        name,
        price,
        stock

    };


    products.push(newProduct);


    res.status(201).json({
        success: true,
        data: newProduct
    });

});

router.put("/:id", (req, res) => {

    const index = products.findIndex(
        p => p.id === req.params.id
    );


    if (index === -1) {

        return res.status(404).json({
            success: false,
            message: "Producto no encontrado"
        });

    }


    const { name, price, stock } = req.body;


    products[index] = {

        id: req.params.id,
        name,
        price,
        stock

    };


    res.json({
        success: true,
        data: products[index]
    });

});
router.delete("/:id", (req, res) => {

    const index = products.findIndex(
        p => p.id === req.params.id
    );


    if (index === -1) {

        return res.status(404).json({
            success: false,
            message: "Producto no encontrado"
        });

    }


    products.splice(index, 1);


    res.json({
        success: true,
        message: "Producto eliminado"
    });

});


export default router;