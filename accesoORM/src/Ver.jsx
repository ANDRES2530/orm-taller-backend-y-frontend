import { useEffect, useState } from "react"
function Ver(){
    async function verUsuario(){
        const [respuesta,setRespuesta]=useState("")
        const [mensaje,setmensaje]=useState("")
        let token=localStorage.getItem('token')
        let datos=await fetch('http://localhost:5000/api/usuario',{
            method:"GET",
            headers:{
                'Content-Type':'application/json',
                'Authorization':'Bearer '+token+"aaaaa"
            }
        })
        let data=await datos.json()
        console.log("hola ajajajja"+data)
        if(data.mensaje){
            setmensaje(data.mansaje)
            setRespuesta("")
        }
        else{
            if(data.respuesta.length>0){
                setRespuesta(data.respuesta[0].nombre)
                setmensaje("")
            }
        }
    }
    useEffect(()=>{
        verUsuario()
    },[])

    return(
        <div>
           {mensaje ? <p>{mensaje}</p>:{respuesta}}

           {mensaje && <p>{mensaje}</p>}
           {respuesta && <p>{respuesta}</p>}

        </div>
    )
}

export default Ver
