import axios from '../api/axios'
import useAuth from './useAuth'

const REFRESH_URL = '/api/auth/refresh'
let refreshPromise = null; // lock to avoid multiple calls

const useRefreshToken = () => {
    const { setAuth } = useAuth();

    const refresh = async () => {
        if (!refreshPromise) {
            refreshPromise = axios.get(REFRESH_URL, { withCredentials: true })
                .then(response => {
                    setAuth(prev => ({
                        ...prev,
                        username: response.data.username,
                        accessToken: response.data.accessToken,
                        profileImage: response.data.profileImage
                    }));
                    return response.data.accessToken;
                })
                .catch(err => {
                    setAuth({ accessToken: '' });
                    throw err;
                })
                .finally(() => {
                    refreshPromise = null; // release lock
                });
        }
        return refreshPromise;
    };

    return refresh;
};

export default useRefreshToken;