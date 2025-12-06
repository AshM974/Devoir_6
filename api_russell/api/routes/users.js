const express = require('express');
const router = express.Router();

const service = require("../services/users");
router.get('/:id', service.getById);
router.put('/add', service.add);
router.post('/update/:id', service.update);
router.delete('/delete/:id', service.delete);

module.exports = router;
