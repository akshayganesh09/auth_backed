const users = require("../data/profiles");

const getUsers = (req, res) => {
    try {
        return res.status(200).json({
            message: "Success",
            data: users
        });
    } catch (err) {
        return res.status(500).json({
            error: "Failed to retrive users"
        });
    }
}

module.exports = { getUsers };