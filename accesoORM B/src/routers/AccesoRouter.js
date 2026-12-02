let express = require('express');
let routes = express.Router();
let AccesoController = require('../controller/AccesoController');

let accesoController = new AccesoController();
routes.post('/registrarse', accesoController.registrarse);
routes.post('/login', accesoController.login);

module.exports = routes;