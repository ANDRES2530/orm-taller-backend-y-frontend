import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TablaUsuario(){
    const [usuarios,setUsuarios]=useState([])
    const [nombre,setNombre]=useState("")
    const [contrasena,setContrasena]=useState("")
    const [correo,setCorreo]=useState("")
    const [id_rol,setId_rol]=useState("")
    const navigate=useNavigate()

    useEffect(()=>{
        traerDatos()
    },[])

    async function traerDatos() {
        let respuesta=await fetch("http://localhost:5000/api/usuario")
        let datos=await respuesta.json()
        console.log(datos)
        setUsuarios(datos.respuestas)
    }

    async function guardar(){
        let respuesta=await fetch("http://localhost:5000/api/usuario",{
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify({
                nombre:nombre,
                correo:correo,
                contrasena:contrasena,
                id_rol:id_rol
            })
        })
        let datos=await respuesta.json()
        alert(datos.mensaje)
        traerDatos()
    }

    function actualizar(id){
        navigate("/actualizar/"+id)
    }

    async function eliminar(id){
        let respuesta=await fetch("http://localhost:5000/api/usuario/"+id,{
            method:"DELETE"
        })
        let mr=await respuesta.json()
        alert(mr.mensaje)
        traerDatos()
    }

    return(
        <div>
            <h1>usuario</h1>
            <div>
                <input placeholder="escribe nombre" onChange={(e)=>setNombre(e.target.value)} />
                <input type="password" placeholder="escribe tu contraseña" onChange={(e)=>setContrasena(e.target.value)} />
                <input placeholder="escribe tu correo" onChange={(e)=>setCorreo(e.target.value)} />
                <input placeholder="escribe el id del rol" onChange={(e)=>setId_rol(e.target.value)} />
                <button onClick={guardar}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>nombre</th>
                        <th>correo</th>
                        <th>id rol</th>
                        <th>actualizar</th>
                        <th>eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((index)=>(
                        <tr key={index.id}>
                            <td>{index.id}</td>
                            <td>{index.nombre}</td>
                            <td>{index.correo}</td>
                            <td>{index.id_rol}</td>
                            <td><button onClick={()=>actualizar(index.id)}>actualizar</button></td>
                            <td><button onClick={()=>eliminar(index.id)}>eliminar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default TablaUsuario