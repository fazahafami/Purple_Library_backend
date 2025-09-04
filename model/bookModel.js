const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    bookId:{
        type:String,
        unique:true,
        required: true
    },
    title:{
         type:String,
        required: true
    },
    author:{
         type:String,
        required: true
    },
    isbn:{
         type:String,
         unique:true,
        required: true
    },
    pbYear:{
         type:Number,
         default: null
    },
    genre:{
         type:String,
         default:""
    },
    copies:{
         type:Number,
        default:1
    }
})


const books = mongoose.model('books',bookSchema)
module.exports = books