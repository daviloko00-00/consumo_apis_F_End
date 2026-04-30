import axios from "axios";
const API_URL = 'https://hp-api.onrender.com/api/characters';

export async function buscarPersonagens() {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Erro ao buscar os personagens", error);
        return [];
        
    }
    
}