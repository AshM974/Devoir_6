const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('./models/user');
const mongodb = require('./db/mongo');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const catwaysRouter = require('./routes/catways');
const reservationsRouter = require('./routes/reservations');
const { ok } = require('assert');
const { checkJWT } = require('./midllewares/private');


mongodb.initClientDbConnection();

const app = express();

app.use(cors({
    exposedHeaders:['Authorization'],
    origin: '*'
}));
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.get("/dashboard", checkJWT, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});
app.use(express.static(path.join(__dirname, 'public')));

app.post('/users/authenticate', async (req, res) => {
    try{
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({message: 'email et mot de passe requis'});
        }

        const user = await User.findOne({email});
        if(!user){
            return  res.status(401).json({message: 'utilisateur inconnu'});
        }

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) {
            return res.status(401).json({ message: 'mot de passe incorrect' });
        }


        const token = jwt.sign(
            {userId: user._id, email: user.email},
            process.env.SECRET_KEY,
            {expiresIn: '1h'}
        );


        return res.status(200).json({
            message: 'authentification réussie', 
            token,
        });
    } catch(error){
        return res.status(500).json({message: 'erreur serveur', error: error.message});
    }

});

app.post('/users/logout', (req,res) => {
    return res.status(200).json({ok: true, message: 'déconnexion réussie'});
});

app.use('/users', checkJWT, usersRouter);
app.use('/catways', checkJWT, catwaysRouter);
app.use('/reservations', require('./routes/reservations'));
app.use('/', indexRouter);



app.post('/users/login', (req, res) => {

  res.send('Login réussi');
});

 app.use(function(req,res, next){
     res.status(404).json({name:'API', version: '1.0', status: 404, message: 'Not Found'});
 });





module.exports = app;
