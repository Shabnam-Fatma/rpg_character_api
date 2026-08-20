const mongoose = require("mongoose");

const characterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 30,
  },
  rank: {
    type: String,
    required: true,
    enum: ["Jonin", "Hokage", "Sannin", "Anbu", "Genin", "Chunin"],
  },
  chakra: {
    type: Number,
    required: true,
    min: 0,
    max: 10000,
  },
  weapon: {
    type: String,
    trim: true,
    maxlength: 50,
    enum: ["Rasengan", "Chidori", "Genjutsu", "Taijutsu", "Kusanagi Sword", "Kekkei Genkai"],
  },
  special_abilities: String,
});

const Character = mongoose.model("Character", characterSchema);

module.exports = Character;
