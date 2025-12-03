const express = require("express");
const router = express.Router();
const { addBook, getBooks, payFine } = require("../cintroller/libraryController");

router.post("/add", addBook);
router.get("/all", getBooks);
router.patch("/pay/:id", payFine);

module.exports = router;
