let rol=require('../models/rolmodels')

class Rolcontroller{
    guardar=async(req,res)=>{
        let {nombre}=req.body
        //funcion sequelize=insert into nombre tabla (campo) values
        let respuesta=await rol.create({nombre})
        return res.json({
            mensaje:"rol registrado correctamente"
        })
    }
    lista=async(req,res)=>{
       let resp=await rol.findAll() 
       return res.json({
        respuestas:resp
       })
    }
    buscarId=async(req,res)=>{
        let{id}=req.params
        let busca=await rol.findByPk(id)
        return res.json({
            respuesta:busca
        })
    }
    actualizar=async(req,res)=>{
        let id=req.params.id
        let {nombre}=req.body
        let busca=await rol.findByPk(id)
        if (busca){
            await busca.update({
                nombre
            })
            return res.json({
                mensaje:"rol actualizado",
                registro:busca
            })
        }
    }
    eliminar=async(req,res)=>{
        let id=req.params.id
        let busca=await rol.findByPk(id)
        if (busca){
            await busca.destroy()
            return res.json({
                mensaje:"rol eliminado",
            })
        }


    }
}
module.exports=Rolcontroller