const Pokemon = require("../models/Pokemon");

const createOne = async function (req, res) {
  try {
    const pokemon = await Pokemon.create(req.body);
    res.status(201).json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const retrieve = async function (req, res) {
  try {
    const pokemons = await Pokemon.find().populate("trainer zone");
    res.status(200).json(pokemons);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const retrieveOne = async function (req, res) {
  try {
    const pokemon = await Pokemon.findById(req.params.id).populate(
      "trainer zone"
    );
    if (!pokemon) {
      return res.status(404).json({ error: "Pokemon not found" });
    }
    res.status(200).json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateOne = async function (req, res) {
  try {
    const pokemon = await Pokemon.findByIdAndUpdate(
      req.params.id,
      req.body
    ).populate("trainer zone");

    if (!pokemon) {
      return res.status(404).json({ error: "Pokemon not found" });
    }

    res.status(200).json(pokemon);
  } catch (error) {
    console.error("Error updating Pokemon:", error);
    res.status(500).json({ error: error.message });
  }
};

const deleteOne = async function (req, res) {
  try {
    const pokemon = await Pokemon.findByIdAndDelete(req.params.id);
    if (!pokemon) {
      return res.status(404).json({ error: "Pokemon not found" });
    }
    res.status(200).json({ message: "Pokemon deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createOne, retrieve, retrieveOne, updateOne, deleteOne };
