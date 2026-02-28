const Book = require("../models/Book");

// Create Book 
const createBook = async (req, res) => {
  try{
    const {title, author} = req.body;
    if(!title || !author) {
      return res.status(400).json({msg: "Title and Author are required"});
    }
    const book = await Book.create({title, author});
     res.status(201).json({
      msg:"Book created successfully",
      data: book
     });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server Error" });
  }
}

const reserveBooks = async (req, res) =>  {
  try {
    const { bookIds } = req.body;

    // const --> let so we can calculate the count 
    let reservedCount = 0;
    for (const id of bookIds) {
      const updated = await Book.findByIdAndUpdate(
        id,
        { isAvailable: false },
        { new: true }
      );
      if (updated) reservedCount++;
    }

    res
      .status(200)
      .json({ 
        msg: "Books reserved successfully",
         count: reservedCount 

      });

  } catch(error) {
      console.error(error);
    res.status(500).json({ msg: "Server Error" });
  }
};


const deleteBook = async (req, res) => {
  try{
    const { id } = req.params;
    
    // validation isn't work so use ID to search and delete the book
    if (!id) {
      return res.status(400).json({ msg: "Invalid Book ID" });
    }

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
    
    res.status(200).json({ 
      msg: "Book deleted",
      delete: deletedBook
     });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server Error" });
  }
  
};

module.exports = { createBook, reserveBooks, deleteBook };
