// const express = require('express');
// const app = express()

// // let products = [
// //     {
// //         id: 1,
// //         name: 'laptop',
// //         price: 500000, 
// //         category: 'Electronics'
// //     },
// //     {
// //         id: 2,
// //         name: 'phone',
// //         price: 250000, 
// //         category: 'Electronics'
// //     }
// // ]

// const PORT = 3000
// app.use(express.json())

// app.post('/products', (req,res) => {
//     const newProduct = {
//         ...req.body,
//         id:Date.now()
//     };
//     products.push(newProduct);
//     res.status(201).json(newProduct)
// });  
// app.get('/products', (req,res) => {
//     res.send('These are my Amazon products')
// })

// // app.get('/', (req, res) => {
// //     res.send('product crud Api is running!');
// // })

// app.listen(3000, () => {
//     console.log(`server is running on port ${PORT}`);
// })
// // app.listen(PORT, () => {
// //     console.log(`server is running on port ${PORT}`);
// // })














const express = require('express');
const app = express();

// app.use(express.json())

let products = [
    {
        id: 1,
        name: 'laptop',
        price: 500000,
        category: 'Electronics'
    },
    {
        id: 2,
        name: 'phone',
        price: 250000,
        category: 'Electronics'
    }
];


// About get
app.get('/products', (req, res) => {
    res.json(products);
});

// About get
//if you want to return one product
app.get('/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const product = products.find((item) => item.id === productId);
    res.json(product)
})


const PORT = 3000;

app.use(express.json());


// About post
app.post('/products', (req, res) => {
    const newProduct = {
        ...req.body,
        id: Date.now()
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

// About put
app.put('/products/:id', (req, res)=> {
    const productId = Number(req.params.id);
    const index = products.findIndex(item => item.id ===productId);
    if (index === -1) {
        return res.status(404).json({message: 'product not found'})
    }

    products[index] = {
        ...products[index],
        ...req.body,
        id:productId
    };
    res.json(products[index])
})


app.delete('/products/:id', (req, res)=> {
    const productId = Number(req.params.id);
    const index = products.findIndex(item => item.id ===productId);
    if (index ===-1) {
        return res.status(404).json({message:'product not found'})
    }
    const deletedProduct = products.splice(index, 1);
    res.json({message:'product deleted successfully',
        product:deletedProduct[0]
    })
})

app.use(express.json())


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});




















// app.post('/product', (req, res)=> {
//     const newProduct = req.body
//     // const ProductName = req.body.name
//     products.push(newProduct)
//     res.status(201).json(products)
// })



// app.post('/products', (req, res)=> {
//     const newProducts = req.body

//     products.push(newProducts)
//     res.status(201).json(newProducts)
// })
