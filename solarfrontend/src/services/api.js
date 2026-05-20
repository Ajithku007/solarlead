import axios from 'axios' 
const api=axios.create({baseURL:'http://127.0.0.1:8000/api/'})

export default api


export async function getleads(){
    return await api.get('leads/')
}

export async function postleads(data) {
    return await api.post('leads/',data)
}

export async function deletelead(id){
    return await api.delete(`leads/${id}/`)   
}

export async function updatelead(id,data){
    return await api.put(`leads/${id}/`,data)
}