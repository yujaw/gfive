import axios from 'axios'
const BASE_URL = 'http://localhost:4000'
// const BASE_URL = 'https://backend-g56l.onrender.com/'


export default axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
})

export const axiosPrivate = axios.create({
    baseURL: BASE_URL,
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true,
})

export { BASE_URL }