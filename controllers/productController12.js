const getAllProducts=(req,res)=>{
    res.send("Fetching all products");
};

const addProduct=(req,res)=>{
    res.send("Adding a new product");
};

const getProductById = (req, res, next) => {
    try {
        const id = req.params.id;

        if (!/^\d+$/.test(id)) {
            const error = new Error("Invalid product ID");
            error.statusCode = 400;
            throw error;
        }

        res.send(`Fetching product with ID: ${id}`);

    } catch (error) {
        next(error);
    }
};

module.exports={
    getAllProducts,
    addProduct,
    getProductById
};