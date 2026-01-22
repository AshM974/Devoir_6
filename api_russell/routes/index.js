const express = require('express');
const path = require('path');
const router = express.Router();

const usersRoute = require('../routes/users');

router.get('/', async(req, res) => {
  res.status(200).json({
    name:'API', 
    version: '1.0', 
    status: 200, 
    message: "Bienvenue sur l'API du port de plaisance Russell"
  });
});

router.get('/documentation.html', (req, res) => {
  return res.sendFile(path.join(__dirname, '..', 'public', 'documentation.html'));
});

router.get('/dashboard.html', (req, res) => {
  return res.sendFile(path.join(__dirname, '..', 'public', 'dashboard.html'));
});

router.use('/users', usersRoute);


module.exports = router;
