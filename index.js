require('dotenv').config
const express=require('express')
const app=express()

const port=4000||process.env.PORT

const data={
  name:"Nikhilesh",
  age:23
}
app.get('/data',(req,res)=>{
  // res.send("<h1>Hello <h1/>")
  res.json(data)
})


app.listen(port,()=>{
  console.log(`Server is listening now ✔✅ ${port}`)
})