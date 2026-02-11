const express = require('express');
const router = express.Router();
const Controller = require('./controller');

// POST route to create user
router.post('/', Controller.createuser);

// GET route to read users
router.get('/', Controller.readUsers);

// PUT route to update user by id
router.put('/:id', Controller.updateUsers);

// DELETE route to delete user by id
router.delete('/:id', Controller.deleteuser);

module.exports = router;
