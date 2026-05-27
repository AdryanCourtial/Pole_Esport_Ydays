import axios from 'axios';
import { FetchAuthentification } from '../api/authentification';


const apiUrl = import.meta.env.VITE_BACKEND_URL

const axiosClient = axios.create({
    baseURL: apiUrl,
    withCredentials: true,
});

axiosClient.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401 && error.response.data.function === "destroy-cookies") {
            FetchAuthentification.logoutUser().then(() => {
                window.location.href = '/home';
            }).catch((logoutError) => {
                console.error("Erreur lors de la déconnexion de l'utilisateur :", logoutError);
            });
        }
        return Promise.reject(error);
    }
);

export default axiosClient