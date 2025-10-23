const Trainer = require("../models/Trainer");
const  Zones = require("../models/Zones")
const createOne = async function (req, res) {
  try {
    const trainer = await Trainer.create(req.body);
    res.status(201).json(trainer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const retrieve = async function (req, res) {
  try {
    const trainers = await Trainer.find().populate('pokemons');
    res.status(200).json(trainers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const getdataboth = async function (req, res) {
  try {
    const trainers = await Trainer.find()
    const zones = await Zones.find()
   res.status(200).json({
      trainers,
      zones,
    });
  } catch (error) {
    console.log(error);
    
    res.status(500).json({ error: error.message });
  }
};


const retrieveOne = async function (req, res) {
  try {
    const trainer = await Trainer.findById(req.params.id).populate('pokemons zone');
    if (!trainer) {
      return res.status(404).json({ error: "Trainer not found" });
    }
    res.status(200).json(trainer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateOne = async function (req, res) {
  try {
    const trainer = await Trainer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('pokemons zone');
    
    if (!trainer) {
      return res.status(404).json({ error: "Trainer not found" });
    }
    res.status(200).json(trainer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteOne = async function (req, res) {
  try {
    const trainer = await Trainer.findByIdAndDelete(req.params.id);
    if (!trainer) {
      return res.status(404).json({ error: "Trainer not found" });
    }
    res.status(200).json({ message: "Trainer deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createOne, retrieve, retrieveOne, updateOne, deleteOne  , getdataboth};
