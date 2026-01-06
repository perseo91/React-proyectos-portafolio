import { useEffect, useState } from 'react'
import { getProyectos } from '../api/api'
import { Link } from 'react-router-dom'
function ProjectList() {
  const [proyectos, setProyectos] = useState([])
  const fetchProyectos = async () => {
     const response = await getProyectos()
     setProyectos(response) 
  }
useEffect(() => {
 fetchProyectos()}, [])

  return (
    
      <div className='flex items-center'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <h1 className='text-4xl font-bold text-blue-900 mb-3.5'>Mis Proyectos</h1>
      <ul  className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
        {proyectos.map(proyecto => (
          <li className='card hover:scale-95 transition-transform'> 
            <h2 className='text-2xl'>
                Titulo: {proyecto.nombre}
              </h2>
              <p>Descripción: {proyecto.descripcion}</p>
              <Link to={proyecto.url}>{proyecto.url}</Link>
          </li>
          
          

        ))}
        
      </ul>
      </div>
    </div>    
    
  )
}

export default ProjectList;
