import { useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import TablaUsuario from './usuario/TablaUsuario'
import TablaRol from './roles/TablaRoles'
import Actualizar from './usuario/actualizar'
import Login from './Login'
import Ver from './Ver'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/usuario' element={<TablaUsuario></TablaUsuario>}></Route>
      <Route path='/actualizar' element={<Actualizar></Actualizar>}></Route>
      <Route path='/rol' element={<TablaRol></TablaRol>}></Route>
      <Route path='/login' element={<Login></Login>}></Route>
      <Route path='/ver' element={<Ver></Ver>}></Route>

    </Routes>
    </BrowserRouter>
  )
}

export default App
