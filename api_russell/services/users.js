const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Verification de tout les MdP
exports.authenticate = async(req, res, next) => {
    const {email,password} = req.body;

    try{
        let user = await User.findOne({email:email},'-__v -createAt -updateAt');
    
        if(user) {
            bcrypt.compare(password, user.password, function(err, response) {
                if(err) {
                    throw new Error(err);
                }
                if(response) {
                    delete user._doc.password;

                    const expireIn = 60*60*24; // 24heure en seconde
                    const token = jwt.sign({
                        user: user
                    },
                    SECRET_KEY,
                    {
                        expireIn: expireIn
                    });
                    
                    res.header('Authorization', 'Bearer' + token);

                    return res.status(200).json('authenticate_succeed');
                }
                return res.status(403).json('wrong_credentials');
            });
        } else {
            return res.status(404).json('user_not_found');
        }
    }catch(error) {
        return res.status(501).json(error);
    }
}

// Callback pour recuperer un utilisateur via son Id
exports.getById = async (req,res,next) => {
    const id = req.params.id;

    try{
        let user  =  await User.findById(id);

        if(user){
            return res.status(200).json(user);
        }
        return res.status(404).json('user_not_found');
    } catch(error){
        return res.status(501).json(error);
    }
};



//Callback  pour ajouter  un user
exports.add = async(req, res, next) => {

    const temp = ({
        name: req.body.name,
        firstname: req.body.firstname,
        email: req.body.email,
        password: req.body.password,
    });

    try {
        let user = await User.create(temp);
        return res.status(201).json(user);
    } catch (error) {
        return res.status(501).json(error);
    }
}

//callback qui servira a modifier un user

exports.update = async(req, res, next) => {
    const id = req.params.id;
    const temp = ({
        name: req.body.name,
        firstname: req.body.firstname,
        email: req.body.email,
        password: req.body.password,
    });

    try {
        let user = await User.findOne({_id : id});

        if(user) {
            Object.keys(temp).forEach((key) => {
                if(!!temp[key]) {
                    user[key] = temp[key];
                }
            });
            await user.save();
            return res.status(200).json(iser);
        }
        return res.status(404).json('user_not_found');
    } catch (error) {
        return res.status(501).json(error);
    }
}


//callback pour supprimer un user

exports.delete = async(req, res, next) => {
    const id = req.params.id;
    try {
        await User.deleteOne({_id : id});
        return res.setatus(200).json('user_deleted');
    } catch(error) {
        return res.status(501).json(error);
    }
}