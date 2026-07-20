import { useEffect, useState } from "react";
import "./interfaz.css"

function TodoApp(){
    const [tareas, setTareas] = useState([])
    const [input, setInput] = useState("")
    const [editar, setEditar] = useState(null)
    const [texto, setTexto] = useState("")
    const [cargando, setCargando] = useState(true)
    

    const agregarTareas = ()=>{
        if(input.trim() === "") return;
        const agregar = {id: Date.now(), texto: input, completada: false}
        setTareas([...tareas, agregar])
        setInput("")
    }

    const eliminarTarea = (id)=>{
        const eliminar = tareas.filter(tarea => tarea.id !== id)
        setTareas(eliminar)
    }

    const checkpush = (id)=>{
        const check = tareas.map(tarea =>{
            if(tarea.id === id) {
                return{...tarea, completada: !tarea.completada}
            }
            return tarea
        })
        setTareas(check)
    }

    const editarTarea = (id)=>{
        const editarT = tareas.map(t =>{
            if(t.id === id) {
                return{...t, texto: texto}
            }
            return t
        })
        setTareas(editarT)
        setTexto("")
        
        
    }

    useEffect(()=>{
    const tareasGuardadas = localStorage.getItem("tareas")

    if(tareasGuardadas){
        setTareas(JSON.parse(tareasGuardadas))
    }
    setCargando(false)

},[])

    useEffect(()=>{

    if(!cargando){
        localStorage.setItem("tareas", JSON.stringify(tareas))
    }

},[tareas, cargando])





    return(
        <div className="contenedor">

            <h1>To-Do Lista 📋</h1> <br />

            <input className="input" type="text" placeholder="Escribí una tarea" value={input} onChange={(e)=>setInput(e.target.value)} /> <button className="btn-agregar" onClick={agregarTareas}>Agregar</button>

                <div>

                    

                    {tareas.map(tarea =>(
                        <div key={tarea.id}>
                            {editar === tarea.id ? (
                                <div className="caja2">
                                    <input className="inp-guardar" type="text" value={texto} onChange={(e)=>setTexto(e.target.value)} />  <button className="btn-guardar" onClick={()=>{editarTarea(tarea.id), setEditar(null)}}>💾</button>
                                </div>
                            ) : (
                                <div className="texto">
                                    <div className="caja">
                                        <input className="completada" checked={tarea.completada} onClick={()=>checkpush(tarea.id)} type="checkbox" name="" id="" /> <p className={tarea.completada ? ("check") : ""}>{tarea.texto}</p>
                                    </div> 
                                    <div className="caja1">
                                        <button className="btn-editar" onClick={()=>{setTexto(tarea.texto), setEditar(tarea.id)}}>✏️</button>
                                        <button className="btn-eliminar" onClick={()=>eliminarTarea(tarea.id)}>❌</button>

                                    </div>
                                </div>
                            )}
                        </div>
                     ))}
                </div>

        </div>
    )
}

export default TodoApp;