const express=require('express')
const cors=require('cors')
let route=require('./src/routers/UsuarioRoutes')
let router=require('./src/routers/RolRouters')
let routes=require('./src/routers/AccesoRouter')

require('dotenv').config();
PORT=process.env.PORT

let app=express()
app.use(express.json())
app.use(cors())

app.use('/api',router)
app.use('/api',route)
app.use('/api',routes)



app.listen(PORT,()=>{
    console.log("Servidor ejecutándose correctamente en el puerto "+PORT)
})