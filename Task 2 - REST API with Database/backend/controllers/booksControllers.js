import books from "../models/books.js";

export const getBooks = async (req, res) => {
    const getBooks = await books.find();
    res.json(getBooks);
};

export const createBook = async (req, res) => {
    const {title, author, genre, year, status} = req.body;
    const newBook = new books({title, author, genre, year, status});
    await newBook.save();
    res.status(200).json({
        status : "success",
        message : "Create Books Successfuly!...",
        data : newBook,
        statusCode : 200
    });
}

export const updateBook = async (req, res) => {
    const { id } = req.params;
    const updated = await books.findByIdAndUpdate(
        id,
        req.body,
         {
            new: true
        });
        res.status(200).json({
            data: updated
        });
};

export const deleteBook = async (req, res) => {
    const {id} = req.params;
    await books.findByIdAndDelete(id);
    res.status(200).json({
        status : "success",
        message : "Book deleted successfuly!..",
    });
};
