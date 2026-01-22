const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


// Lister l'ensemble des utilisateurs
exports.getAll = async (req, res, next) => {
    try{
        const users = await User.find({}, '-__v -password -createdAt -updatedAt');
        return res.status(200).json(users);
    } catch(error){
        return res.status(500).json({ message: 'Server error', error: error.message || error });
    }
};

// Authentifier un utilisateur
exports.authenticate = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email: email }, '-__v -createdAt -updatedAt');
        if (!user) return res.status(404).json('user_not_found');

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(403).json('wrong_credentials');

        delete user._doc.password;
        const expireIn = 60 * 60 * 24; // 24h
        const token = jwt.sign({ user: user }, process.env.SECRET_KEY || 'changeme', { expiresIn: expireIn });
        return res.status(200).json({ 
            message: 'authentication_successful',
            token: token,
            user: {
                id: user._id,
                name: user.name,
                firstname: user.firstname,
                email: user.email
            }
        });

    } catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message || error });
    }
};

// Get user by id
const mongoose = require('mongoose');
exports.getById = async (req, res, next) => {
    const id = req.params.id;
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid id format' });
        }
        const user = await User.findById(id);
        if (!user) return res.status(404).json('user_not_found');
        delete user._doc.password;
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message || error });
    }
};

// Creer un utilisateur
exports.add = async (req, res, next) => {
    const temp = {
        name: req.body.name,
        firstname: req.body.firstname,
        email: req.body.email,
        password: req.body.password,
    };
    try {
        const user = await User.create(temp);
        delete user._doc.password;
        return res.status(201).json(user);
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: 'Validation failed', errors: error.errors });
        }
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Email already exists' });
        }
        return res.status(500).json({ message: 'Server error', error: error.message || error });
    }
};

// Modifier un utilisateur
exports.update = async (req, res, next) => {
    const id = req.params.id;
    const temp = {
        name: req.body.name,
        firstname: req.body.firstname,
        email: req.body.email,
        password: req.body.password,
    };
    try {
        const user = await User.findById(id);
        if (!user) return res.status(404).json('user_not_found');
        Object.keys(temp).forEach((key) => {
            if (temp[key]) user[key] = temp[key];
        });
        await user.save();
        delete user._doc.password;
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message || error });
    }
};

// Supprimer un utilisateur
exports.delete = async (req, res, next) => {
    const id = req.params.id;
    try {
        await User.deleteOne({ _id: id });
        return res.status(200).json('user_deleted');
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message || error });
    }
};