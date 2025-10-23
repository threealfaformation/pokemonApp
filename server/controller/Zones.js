const Zones = require("../models/Zones");

const createOne = async function (req, res) {
  try {
    const zone = await Zones.create(req.body);
    res.status(201).json(zone);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const retrieve = async (req, res) => {
  try {
    const zones = await Zones.find().populate("pokemons");
    res.status(200).json(zones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const retrieveOne = async (req, res) => {
  try {
    const zone = await Zones.findById(req.params.id).populate("pokemons");
    if (!zone) return res.status(404).json({ error: "Zone not found" });
    res.status(200).json(zone);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const updateOne = async function (req, res) {
  try {
    const zone = await Zones.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('pokemons trainers');
    
    if (!zone) {
      return res.status(404).json({ error: "Zone not found" });
    }
    res.status(200).json(zone);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteOne = async function (req, res) {
  try {
    const zone = await Zones.findByIdAndDelete(req.params.id);
    if (!zone) {
      return res.status(404).json({ error: "Zone not found" });
    }
    res.status(200).json({ message: "Zone deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createOne, retrieve, retrieveOne, updateOne, deleteOne };
