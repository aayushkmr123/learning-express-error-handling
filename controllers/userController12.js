const getAllUsers=(req,res)=>{
    res.send("Fetching all users");
};

const addUser = (req,res)=>{
    res.send("Adding a new user");
};

const getUserById = (req, res, next) => {
    try {
        const id = req.params.id;

        if (!/^\d+$/.test(id)) {
            const error = new Error("Invalid user ID");
            error.statusCode = 400;
            throw error;
        }

        res.send(`Fetching user with ID: ${id}`);

    } catch (error) {
        next(error);
    }
};

module.exports={
    getAllUsers,
    addUser,
    getUserById
};