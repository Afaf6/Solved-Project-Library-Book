const express = require("express");
const router = express.Router();
const { createBook, reserveBooks, deleteBook } = require("../controllers/bookController");

router.post("/books/create", createBook);
// post --> get
router.get("/books/reserve", reserveBooks);
router.delete("/books/:id", deleteBook);

module.exports = router;
