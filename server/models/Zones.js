
const mongoose = require("mongoose");

const zoneSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  trainers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Trainer" }],
});

zoneSchema.virtual("pokemons", {
  ref: "Pokemon",
  localField: "_id",
  foreignField: "zone",
});

zoneSchema.set("toObject", { virtuals: true });
zoneSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Zone", zoneSchema);
