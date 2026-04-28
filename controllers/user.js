const User = require('../models/User');
const bcrypt = require('bcrypt');
const auth = require('../auth.js');

module.exports.registerUser = (req, res) => {
    
    let newUser = new User({
        name: req.body.name || "User", 
        email: req.body.email,
        password: bcrypt.hashSync(req.body.password, 10)
    });

    return newUser.save()
        .then(() => res.status(201).send({ message: 'Registered successfully' }))
        .catch(error => auth.errorHandler(error, req, res));
};

module.exports.loginUser = (req, res) => {
    return User.findOne({ email: req.body.email })
        .then(user => {
            if (!user) return res.status(404).send({ message: 'No email found' });

            const isPasswordCorrect = bcrypt.compareSync(req.body.password, user.password);
            if (isPasswordCorrect) {
                return res.status(200).send({ access: auth.createAccessToken(user) });
            } else {
                return res.status(401).send({ message: 'Incorrect email or password' });
            }
        })
        .catch(error => auth.errorHandler(error, req, res));
};


module.exports.getDetails = (req, res) => {
    return User.findById(req.user.id)
        .then(user => {
            if (!user) return res.status(404).send({ message: 'User not found' });
            user.password = undefined; 
            return res.status(200).send({ user });
        })
        .catch(error => auth.errorHandler(error, req, res));
};