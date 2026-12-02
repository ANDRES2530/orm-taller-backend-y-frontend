let usuario=require('../models/usuariomodels')

class UsuarioController{
    guardar=async(req,res)=>{
        let {nombre,contrasena,correo,id_rol}=req.body
        //funcion sequelize=insert into nombre tabla (campo) values
        let respuesta=await usuario.create({nombre,contrasena,correo,id_rol})
        return res.json({
            mensaje:"usuario registrado correctamente"
        })
    }
    lista=async(req,res)=>{
       let resp=await usuario.findAll() 
       return res.json({
        respuestas:resp
       })
    }
    buscarId=async(req,res)=>{
        let{id}=req.params
        let busca=await usuario.findByPk(id)
        return res.json({
            respuesta:busca
        })
    }
    actualizar=async(req,res)=>{
        let id=req.params.id
        let {nombre,contrasena,correo,id_rol}=req.body
        let busca=await usuario.findByPk(id)
        if (busca){
            await busca.update({
                nombre,
                correo,
                contrasena,
                id_rol
            })
            return res.json({
                mensaje:"usuario actualizado",
                registro:busca
            })
        }
    }
    eliminar=async(req,res)=>{
        let id=req.params.id
        let busca=await usuario.findByPk(id)
        if (busca){
            await busca.destroy()
            return res.json({
                mensaje:"usuario eliminado",
            })
        }


    }
}
module.exports=UsuarioController