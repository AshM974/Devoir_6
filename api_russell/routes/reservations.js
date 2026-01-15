const express = require('express');
const router = express.Router();

const service = require("../services/reservations");
router.get('/', service.getAll);
router.get('/:id', service.getById);
router.put('/add', service.add);
router.patch('/:id', service.update);
router.delete('/:id', service.delete);



module.exports = router;