const Character = require("../models/characterModel");

const createCharacter = async (req, res) => {
  try {
    const char = await Character.create(req.body);
    if (char) {
      res.status(201).json({
        message: "Character created Successfully",
        char,
      });
    } else {
      res.status(404).json({
        message: "Error",
      });
    }
  } catch (err) {
    res.status(500).json({
      message: "Error",
      err: err.message,
    });
  }
};

const getCharacterByQuery = async (req, res) => {
  try {
    console.log(req.query);
    const char = await Character.find(req.query);
    if (char) {
      res.status(201).json({
        message: "Found Characters Successfully",
        char,
      });
    } else {
      res.status(404).json("err: Request failed");
    }
  } catch (err) {
    res.status(500).json({
      message: "Error",
      err: err.message,
    });
  }
};

const getCharacterById = async (req, res) => {
  try {
    const char = await Character.findById(req.params.id);
    if (char) {
      res.status(201).json({
        message: "Found Characters Successfully",
        char,
      });
    } else {
      res.status(404).json("err: Character doesn't exist");
    }
  } catch (err) {
    res.status(500).json({
      message: "Error",
      err: err.message,
    });
  }
};

const deleteCharacter = async (req, res) => {
  try {
    const char = await Character.deleteOne({_id: req.params.id});
    if (char.deletedCount === 0) {
      res.status(404).json("Character not Found");
    } else {
      res.status(201).json({
        message: "Success",
        result: char,
      });
    }
  } catch (err) {
    res.status(500).json({
      message: "error",
      err: err.message,
    });
  }
};

const updateCharacter = async (req, res) => {
  try {
    const char = await Character.updateOne({_id: req.params.id}, {$set: req.body})
    if (char.matchedCount === 0) {
      res.status(404).json("Character not Found");
    } else {
      res.status(201).json({
        message: "Success",
        result: char,
      });
    }
  }
  catch(err) {
    res.status(500).json({
      message: "Error",
      err: err.message
    })
  }
}

module.exports = {
  createCharacter,
  getCharacterByQuery,
  getCharacterById,
  deleteCharacter,
  updateCharacter
};
