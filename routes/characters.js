const express = require("express");
const router = express.Router();

const {
  createCharacter,
  getCharacterByQuery,
  getCharacterById,
  deleteCharacter,
  updateCharacter,
} = require("../controllers/characterController");

router.post("/", createCharacter);

router.get("/", getCharacterByQuery);

router.get("/:id", getCharacterById);

router.delete("/:id", deleteCharacter);

router.put("/:id", updateCharacter)

module.exports = router;
