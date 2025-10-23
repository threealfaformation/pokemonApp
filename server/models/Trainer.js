// models/Trainer.js
const mongoose = require("mongoose");

const trainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: Number, default: 1 },
  zone: { type: mongoose.Schema.Types.ObjectId, ref: "Zone" },
});

trainerSchema.virtual("pokemons", {
  ref: "Pokemon",
  localField: "_id",
  foreignField: "trainer",
});
trainerSchema.set("toObject", { virtuals: true });
trainerSchema.set("toJSON", { virtuals: true });
module.exports = mongoose.model("Trainer", trainerSchema);
