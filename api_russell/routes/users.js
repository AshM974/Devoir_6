const express = require('express');
const router = express.Router();

const service = require("../services/users");
router.post('/authenticate', service.authenticate);
router.get('/:id', service.getById);
router.post('/', service.add);
router.patch('/update/:id', service.update);
router.delete('/delete/:id', service.delete);


module.exports = router;

