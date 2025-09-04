const books = require('../model/bookModel')

//add a book
exports.addBookController = async (req, res) => {
    // console.log('inside controller');

    const { bookId, title, author, isbn, pbYear, genre, copies } = req.body
    try {
        if (!bookId || !title || !author || !isbn) {
            return res.status(401).json('Required Fileds are missing')
        }
        if (copies < 0) {
            return res.status(401).json('Avaialble Copies must be a positive number.')
        }

        const existingBookId = await books.findOne({ bookId })
        const existingIsbn = await books.findOne({ isbn })

        if (existingBookId) {
            res.status(400).json('Book ID already exists.')
        }
        else if (existingIsbn) {
            res.status(400).json('ISBN already exists.')
        }
        else {
            const newBook = await new books({ bookId, title, author, isbn, pbYear, genre, copies })
            await newBook.save()
            res.status(200).json(newBook)
        }

    } catch (error) {
        res.status(500).json(error)
    }

}

//get all books
exports.getAllBooksController = async (req, res) => {
    const searchKey = req.query.search
    try {
        const allBooks = await books.find({ $or:[
            {title:{$regex : searchKey, $options:'i'}},
            {author:{$regex : searchKey, $options:'i'}}
        ]})
        res.status(200).json(allBooks)

    } catch (error) {
        res.status(500).json(error)
    }
}

//get a book
exports.getABookController = async (req, res) => {
    const { id } = req.params
    try {
        const bookDetails = await books.findById(id)
        res.status(200).json(bookDetails)

    } catch (error) {
        res.status(500).json(error)
    }
}

//upadte a book
exports.updateBookController = async (req, res) => {
    const { id } = req.params
    const { bookId, title, author, isbn, pbYear, genre, copies } = req.body
    try {
        if (!bookId || !title || !author || !isbn) {
            return res.status(401).json('Required Fileds are missing')
        }
        if (copies < 0) {
            return res.status(401).json('Avaialble Copies must be a positive number.')
        }

        const updateBook = await books.findByIdAndUpdate(id, { bookId, title, author, isbn, pbYear, genre, copies }, { new: true })

        if (updateBook) {
            res.status(200).json(updateBook)
        }
        else{
            res.status(401).json('Update failed.')
        }



    } catch (error) {
        res.status(500).json(error)
    }
}

//delete a book
exports.deleteBookController = async(req,res)=>{
   const { id } = req.params
   try {
    const deleteBook = await books.findByIdAndDelete(id)
     if (deleteBook) {
            res.status(200).json(deleteBook)
        }
        else{
            res.status(401).json('Deletion failed.')
        }

   } catch (error) {
    res.status(500).json(error)
   }
}