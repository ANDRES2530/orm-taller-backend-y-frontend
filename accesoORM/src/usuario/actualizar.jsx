import { useState, } from "react";
import { useParams,useNavigate } from "react-router-dom";

function Actualizar(){
    const {id}=useParams()
    const [nombre,setNombre]=useState("")
    const [contrasena,setContrasena]=useState("")
    const [correo,setCorreo]=useState("")
    const [id_rol,setId_rol]=useState("")
    const navigate=useNavigate()

    
    async function actualizar() {
        alert(id)
        let respuesta=await fetch("http://localhost:3000/api/usuario/"+id,{
            method:"PUT",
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
        let res=await respuesta.json()
        alert(res.mensaje)
        navigate("/usuario")
    }
   
    return(
        <div>
            <h1>actualizar usuario</h1>
            <div>
                <input placeholder="escribe nombre" onChange={(e)=>setNombre(e.target.value)} />
                <input type="password" placeholder="escribe tu contraseña" onChange={(e)=>setContrasena(e.target.value)} />
                <input placeholder="escribe tu correo" onChange={(e)=>setCorreo(e.target.value)} />
                <input placeholder="escribe el id del rol" onChange={(e)=>setId_rol(e.target.value)} />
            </div>
        </div>
    )
}
export default Actualizar