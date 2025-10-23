const User = require('express').Router();
const {login ,register } = require('../controller/User');

User.route('/login')
.post(login)


User.route('/register')
.post(register)

module.exports = User;
