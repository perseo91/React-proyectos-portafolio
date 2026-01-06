import { BrowserRouter,Router,Routes,Route } from 'react-router-dom'
import ProjectList  from './pages/ProjectList'
import CreateProject  from './pages/CreateProject'
import NavBar  from './components/NavBar'

function App() {
  
 
  return (
  <BrowserRouter>
  <NavBar/>
    <Routes>
      <Route path=''  element={<ProjectList/>}></Route>
      <Route path='/crear' element={<CreateProject />} />

    </Routes>
  </BrowserRouter>
    
  )
}

export default App
