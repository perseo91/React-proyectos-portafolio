
import axios from 'axios';
const api= axios.create({
    baseURL:'http://127.0.0.1:8000/api',
    headers:{'Content-Type':'application/json'

    }
})
export const getProyectos= async () => {
    try{
    const response=await api.get('/proyectos/');
    return response.data;
    }catch(error){
        console.log(error);
    }
}
export const createProject = async(project) => {
    try {
        const response = await api.post("/proyectos/", project);
        return response.data;
    } catch (error) {
        console.log(error);
    }
 }
export default api;