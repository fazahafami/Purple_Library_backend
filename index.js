const express = require('express')
require('dotenv').config()
const cors = require('cors')
const route = require('./routes')
require('./connectionDB')


const Library = express()

Library.use(cors())
Library.use(express.json())

Library.use(route)


PORT = process.env.PORT 


Library.listen(PORT,()=>{
    try {
       console.log(`Server running Successfully at PORT : ${PORT}`);
        
    } catch (error) {
      console.log(error);
        
    }
})