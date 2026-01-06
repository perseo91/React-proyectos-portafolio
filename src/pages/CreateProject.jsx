import { useState } from "react"
import { createProject } from "../api/api"
import { useNavigate } from 'react-router-dom'


function CreateProject(){
    const navigate = useNavigate()
    const [ formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        url: ''
    })
     const handleChange = (e) => {
        const { name, value } = e.target
         setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await createProject(formData)
            alert("Proyecto creado con éxito!!!")
            navigate('/')
    
            
        } catch (error) {
            alert('Hubo un error ', error)
        }

    }    
   

    return(
       <div className="flex flex-col items-center w-96 mx-auto">
        <h1 className="text-4xl font-bold text-blue-900 mb-3.5">Nuevo proyecto</h1>
          <form onSubmit={handleSubmit}>
            <label>
                Nombre de proyecto
            </label>
            <input
            className="input"
            type="text"
            id="nombre"
            name="nombre"
            placeholder="ej: nombre proyecto"
            value={formData.nombre}
            onChange={handleChange}          
            />
            <br />
            <label>
                Breve descripción
            </label>
            <textarea
            className="input"
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            
            />
            <br />
            <label>
                Url del proyecto
            </label>
            <input
            className="input"
            type="url"
            id="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            />
            <br />
            <button
            type="submit"
            className="mt-5 px-6 py-2 border-2 rounded-lg border-slate-600 bg-linear-to-br from-blue-600 to-indigo-600 text-white"
            >Guardar</button>
          </form>
        </div>
    )
      
}
export default CreateProject;