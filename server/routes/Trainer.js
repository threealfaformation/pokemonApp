const Trainer = require('express').Router();
const {createOne, retrieve, retrieveOne, updateOne, deleteOne , getdataboth} = require('../controller/Trainer');
const auth = require('../middleware/auth');
Trainer.route('/')
.get(retrieve)
.post(auth , createOne)
Trainer.route('/getdata')
  .get(getdataboth);

Trainer.route('/:id')
.get(retrieveOne)
.put(auth , updateOne)
.delete(auth , deleteOne)


module.exports = Trainer;
