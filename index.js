const express = require('express')
const app = express()

const db=require('./config/db')
const userRouter = require('./routes/userRouter')


app.use(express.json())//Middleware
app.use(userRouter)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(3000, () => {
  console.log(`Example app listening on port  3000`)
})
