// src/routes/members.routes.js

const express = require('express');
const router = express.Router();
const membersController = require('../controllers/members.controller');

// Prinsip: Proper HTTP Methods (2) dan Resource-Oriented URI (1)

router.get('/', membersController.getAll);
router.get('/:id', membersController.getById); 
router.post('/', membersController.create);
router.put('/:id', membersController.update);
router.delete('/:id', membersController.remove); 

module.exports = router;