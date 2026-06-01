import axios from 'axios'

const BACKEND_URL=axios.create({
    baseURL: import.meta.env.VITE_Backend_URL
});

export default BACKEND_URL