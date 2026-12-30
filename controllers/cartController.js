const getCart = (req, res, next) => {
    try {
        const userId = req.params.userId;

        if (!/^\d+$/.test(userId)) {
            const error = new Error("Invalid user ID for cart");
            error.statusCode = 400;
            throw error;
        }

        res.send(`Fetching cart for user with ID: ${userId}`);

    } catch (error) {
        next(error);
    }
};

const addToCart = (req, res, next) => {
    try {
        const userId = req.params.userId;

        if (!/^\d+$/.test(userId)) {
            const error = new Error("Invalid user ID for cart");
            error.statusCode = 400;
            throw error;
        }

        res.send(`Adding product to cart for user with ID: ${userId}`);

    } catch (error) {
        next(error);
    }
};

module.exports={
    getCart,
    addToCart
};