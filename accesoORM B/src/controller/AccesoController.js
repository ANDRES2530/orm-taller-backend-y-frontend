let Usuario=require('../models/usuariomodels')
let Rols=require('../models/rolmodels')
let bcrypt=require("bcrypt")
let jwt=require("jsonwebtoken");
const Usuario = require('../models/usuariomodels');
require("dotenv").config();
class AccesoController{
    registrarse=async(req,res)=>{
        let {nombre,correo,contrasena,id_rol}=req.body
        let passencript=await bcrypt.hash(contrasena,10)
        let respuesta=await User.create({nombre,correo,contrasena:passencript,id_rol})

       let token=jwt.sign({
            id:respuesta.id,
            correo:correo,
            id_rol:id_rol
        },process.env.TOKEN_SECRET,
        {
            expiresIn:"2h"
        })


        return res.json({
            Usuario:correo,
            token:token
        })

        
    }
   login=async(req,res)=>{
        let {correo,contrasena}=req.body
        let respuesta=await Usuario.findOne({
            where:{
                correo:correo
            }
        })
        let validar=await bcrypt.compare(contrasena,respuesta.contrasena)
        if(validar){
            let token= jwt.sign({
            id:respuesta.id,
            correo:respuesta.correo,
            id_rol:respuesta.id_rol
        },process.env.TOKEN_SECRET,
        {
            expiresIn:"2h"
        })

        return res.json({
            Usuario:correo,
            token:token
        })
        }
    }
}
module.exports=AccesoController

