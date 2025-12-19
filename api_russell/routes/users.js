const express = require('express');
const router = express.Router();

const service = require("../services/users");
const private = require("../midllewares/private");


router.post('/authenticate', service.authenticate);
router.post('/add', service.add);
router.patch('/update/:id', private.checkJWT, service.update);
router.delete('/delete/:id', private.checkJWT, service.delete);
router.get('/', service.getAll);
router.get('/:id', private.checkJWT, service.getById);


module.exports = router;

