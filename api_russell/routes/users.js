const express = require('express');
const router = express.Router();

const service = require("../services/users");
router.post('/authenticate', service.authenticate);
router.post('/add', service.add);
router.patch('/update/:id', service.update);
router.delete('/delete/:id', service.delete);
// placer la route paramétrée en dernier pour éviter qu'elle capture des routes fixes (ex: /add)
router.get('/:id', service.getById);


module.exports = router;

