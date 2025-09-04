const express = require('express')
const bookController = require('./controller/bookController')

const route = new express.Router()

//to add a book
route.post('/add-book',bookController.addBookController)

//get all books
route.get('/get-books',bookController.getAllBooksController)

//get a book by id
route.get('/book/:id',bookController.getABookController)

//update a book by id
route.put('/update-book/:id',bookController.updateBookController)

//delete a book by id
route.delete('/delete-book/:id',bookController.deleteBookController)

module.exports = route