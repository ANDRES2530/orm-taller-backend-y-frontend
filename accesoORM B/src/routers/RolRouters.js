let express=require('express');
let route=express.Router();
let RolController=require('../controller/RolController')

let rolController=new RolController()
route.post('/rol',rolController.guardar)
route.get('/rol',rolController.lista)
route.get('/rol/:id',rolController.buscarId)
route.put('/rol/:id',rolController.actualizar)
route.delete('/rol/:id',rolController.eliminar)

module.exports=route