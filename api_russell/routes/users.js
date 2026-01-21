const express = require('express');
const router = express.Router();
const User = require("../models/user");

const service = require("../services/users");
const private = require("../midllewares/private");


router.post('/', async (req, res) => {
    try {
        const { name, firstname, email, password } = req.body;

        if (!name || !firstname || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(409).json({ message: 'Email already in use' });
        }

        const newUser = new User({ name, firstname, email, password });

        return res.status(201).json({ 
            message: 'User created successfully', 
            user: { id: newUser._id, name: newUser.name, email: newUser.email }, 
        });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message });    
    }
});




router.post('/authenticate', service.authenticate);
router.post('/add', service.add);
router.patch('/update/:id', private.checkJWT, service.update);
router.delete('/delete/:id', private.checkJWT, service.delete);
router.get('/', service.getAll);
router.get('/:id', private.checkJWT, service.getById);


module.exports = router;

