import { useState } from "react"

function Login(){
    const [correo,setCorreo]=useState("")
    const [contrasena,setContrasena]=useState("")
    async function logeo(){
        let respuesta=await fetch('http://localhost:5000/api/login',
            {
                method:"POST",
                headers:{
                    'content-type':'application/json'
                },
                body:JSON.stringify({
                    correo:correo,
                    contrasena:contrasena
                })
            }
        )
        let resp=await respuesta.json()
        localStorage.setItem('usuario',resp.usuario)
        localStorage.setItem('token',resp.token)
    }
    return(
        <div>
            <input placeholder="escribe correo" onChange={(e)=>setCorreo(e.target.value)} />
            <input placeholder="escribe contraseña" onChange={(e)=>setContrasena(e.target.value)} />
            <button onClick={logeo}>login</button>
        </div>
    )
}
export default Login