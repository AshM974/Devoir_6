var express = require('express');
var router = express.Router();

const usersRoute = require('../routes/users');

/* GET home page. */
router.get('/', async(req, res) => {
  res.status(200).json({
    name:'API', 
    version: '1.0', 
    status: 200, 
    message: "Bienvenue sur l'API du port de plaisance Russell"
  });
});

router.use('/users', usersRoute);

module.exports = router;
