const Pokemon = require('express').Router();
const {createOne, retrieve, retrieveOne, updateOne, deleteOne} = require('../controller/Pokemon');
const auth = require('../middleware/auth');

Pokemon.route('/')
.get(retrieve)
.post( createOne)

Pokemon.route('/:id')
.get(retrieveOne)
.put(auth , updateOne)
.delete(auth , deleteOne)

module.exports = Pokemon;
