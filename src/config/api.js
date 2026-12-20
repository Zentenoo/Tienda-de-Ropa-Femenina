import axios from 'axios'

// URL de la API. Se configura con la variable VITE_API_URL (archivo .env).
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5005'

axios.defaults.baseURL = API_URL
