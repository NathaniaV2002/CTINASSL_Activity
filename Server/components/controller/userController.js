
const User = require('../models/userModel');

const UserController = {

    // GET ALL USERS
    getAllUsers: async (request, response) => {
        try {
            const users = await User.find();

            response.status(200).json(users);

        } catch (error) {
            response.status(500).json({
                message: "Error retrieving users",
                error: error.message
            });
        }
    },

    // CREATE USER
    createUser: async (request, response) => {
        try {
            const user = await User.create(request.body);

            response.status(201).json({
                message: "User created successfully",
                user
            });

        } catch (error) {
            response.status(400).json({
                message: "Error creating user",
                error: error.message
            });
        }
    },

    // UPDATE USER
    updateUser: async (request, response) => {
        try {
            const user = await User.findByIdAndUpdate(
                request.params.id,
                request.body,
                { new: true, runValidators: true }
            );

            if (!user) {
                return response.status(404).json({
                    message: "User not found"
                });
            }

            response.status(200).json({
                message: "User updated successfully",
                user
            });

        } catch (error) {
            response.status(400).json({
                message: "Error updating user",
                error: error.message
            });
        }
    },

    // DELETE USER
    deleteUser: async (request, response) => {
        try {
            const user = await User.findByIdAndDelete(
                request.params.id
            );

            if (!user) {
                return response.status(404).json({
                    message: "User not found"
                });
            }

            response.status(200).json({
                message: "User deleted successfully"
            });

        } catch (error) {
            response.status(400).json({
                message: "Error deleting user",
                error: error.message
            });
        }
    }
};

module.exports = UserController;

