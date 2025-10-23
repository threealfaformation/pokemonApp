const Zones = require('express').Router();
const {createOne, retrieve, retrieveOne, updateOne, deleteOne} = require('../controller/Zones');
const auth = require('../middleware/auth');
Zones.route('/')
.get(retrieve)
.post(auth , createOne)

Zones.route('/:id')
.get(retrieveOne)
.put(auth , updateOne)
.delete(auth , deleteOne)

module.exports = Zones;
