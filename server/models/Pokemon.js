// This is the model

var mongoose = require('mongoose');

//const db = require('../db/index.js');

// TODO: Complete the pokemonSchema below.
var pokemonSchema = mongoose.Schema({
    imageUrl: String,
    name: String,
     level : Number,
    types : [String],
  trainer: { type: mongoose.Schema.Types.ObjectId, ref: "Trainer" },
  zone: { type: mongoose.Schema.Types.ObjectId, ref: "Zone" },

});
 

// TODO: Register the pokemonSchema with Mongoose as the 'Pokemon' collection.
let Pokemon = mongoose.model('Pokemon', pokemonSchema);


module.exports = Pokemon;
