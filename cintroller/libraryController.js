const Book = require("../model/libraryModel");

// Add new book
const addBook = async (req, res) => {
  try {
    const { name, takenDate, returnDate, fine } = req.body;
    const book = await Book.create({ name, takenDate, returnDate, fine });
    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add book" });
  }
};

// Get all books
const getBooks = async (req, res) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch books" });
  }
};

// Mark book as paid
const payFine = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findByPk(id);
    if (!book) return res.status(404).json({ error: "Book not found" });

    book.paid = true;
    await book.save();
    res.json({ message: "Fine paid successfully", book });
  } catch (err) {
    res.status(500).json({ error: "Failed to pay fine" });
  }
};

module.exports = { addBook, getBooks, payFine };
