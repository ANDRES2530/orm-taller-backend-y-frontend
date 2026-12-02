let express=require('express');
let router=express.Router();
let UsuarioController=require('../controller/UsuarioController');

let usuarioController=new UsuarioController()
router.post('/usuario',usuarioController.guardar)
router.get('/usuario',usuarioController.lista)
router.get('/usuario/:id',usuarioController.buscarId)
router.put('/usuario/:id',usuarioController.actualizar)
router.delete('/usuario/:id',usuarioController.eliminar)


module.exports=router

