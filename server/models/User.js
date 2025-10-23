var mongoose = require('mongoose');

var userSchema = mongoose.Schema({
    username : {type: String, required: true, unique: true},
    password : {type: String, required: true} , 
   role: { type: String, default: 'user' } 

});

let User = mongoose.model('User', userSchema);

module.exports = User