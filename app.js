const express=require("express");

const app=express();

const PORT=4000;

app.use(express.json());

const userRoutes=require('./routes/userRoutes');
const productRoutes=require('./routes/productRoutes');
const cartRoutes= require('./routes/cartRoutes');

const errorHandler = require("./middlewares/errorHandler");

app.use('/users',userRoutes);
app.use('/products',productRoutes);
app.use('/cart',cartRoutes);

app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.statusCode = 404;
    next(error);
});

app.use(errorHandler);

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});