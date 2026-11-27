const router = require('express').Router();

const UserController = require('../controller/userController');

// GET all users
router.get('/', UserController.getAllUsers);

// CREATE user
router.post('/create', UserController.createUser);

// UPDATE user
router.put('/update/:id', UserController.updateUser);

// DELETE user
router.delete('/delete/:id', UserController.deleteUser);

module.exports = router;
