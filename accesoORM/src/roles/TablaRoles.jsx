import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TablaRol(){
    const [roles,setRoles]=useState([])
    const [nombre,setNombre]=useState("")
    const navigate=useNavigate()

    useEffect(()=>{
        traerDatos()
    },[])

    async function traerDatos() {
        let respuesta=await fetch("http://localhost:5000/api/rol")
        let datos=await respuesta.json()
        console.log(datos)
        setRoles(datos.respuestas)
    }

    async function guardar(){
        let respuesta=await fetch("http://localhost:5000/api/rol",{
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify({
                nombre:nombre
            })
        })
        let datos=await respuesta.json()
        alert(datos.mensaje)
        traerDatos()
    }

    function actualizar(id){
        navigate("/actualizarRol/"+id)
    }

    async function eliminar(id){
        let respuesta=await fetch("http://localhost:5000/api/rol/"+id,{
            method:"DELETE"
        })
        let mr=await respuesta.json()
        alert(mr.mensaje)
        traerDatos()
    }

    return(
        <div>
            <h1>roles</h1>
            <div>
                <input placeholder="escribe el nombre del rol" onChange={(e)=>setNombre(e.target.value)} />
                <button onClick={guardar}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>nombre</th>
                        <th>actualizar</th>
                        <th>eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {roles.map((index)=>(
                        <tr key={index.id}>
                            <td>{index.id}</td>
                            <td>{index.nombre}</td>
                            <td><button onClick={()=>actualizar(index.id)}>actualizar</button></td>
                            <td><button onClick={()=>eliminar(index.id)}>eliminar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default TablaRol