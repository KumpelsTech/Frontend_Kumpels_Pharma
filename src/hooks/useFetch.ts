import { useCallback, useContext, useState } from 'react';
import axios from 'axios';
import AuthContext from './auth/AuthContextProvider';

// Mapeo de servicios y sus respectivas URLs
const serviceBaseURLs: Record<string, { baseURL: string; apiVersion: string }> = {
    'pharma': {
        baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:3000/',
        apiVersion: import.meta.env.VITE_API_VERSION || 'v1/',
    },
    'on-time': {
        baseURL: import.meta.env.VITE_BASE_URL_ONTIME || 'http://localhost:3001/',
        apiVersion: import.meta.env.VITE_API_VERSION_ONTIME || 'v1/',
    },
};

/**
 * Hook personalizado para realizar peticiones HTTP con manejo de autenticación automática.
 * Utiliza Axios para realizar las peticiones y gestiona automáticamente la renovación del token de acceso si es necesario.
 * 
 * @template RequestData Tipo de datos de la solicitud.
 * @template ResponseData Tipo de datos de la respuesta esperada.
 * @returns {{
 *   fetchData: (
 *     endPoint: string, 
 *     method: string, 
 *     queryParams?: Record<string, any>, 
 *     data?: RequestData, 
 *     tokenAux?: string, 
 *     service?: 'pharma' | 'on-time' // Opción para seleccionar el servicio
 *   ) => Promise<ResponseData | undefined>, 
 *   loading: boolean, 
 *   error: any 
 * }} Objeto con funciones y estados para realizar peticiones HTTP.
 */
export function useFetch<RequestData, ResponseData>(): {
    fetchData: (
        endPoint: string,
        method: string,
        queryParams?: Record<string, any>,
        data?: RequestData,
        tokenAux?: string,
        service?: 'pharma' | 'on-time' // Opción para seleccionar el servicio
    ) => Promise<ResponseData | undefined>;
    loading: boolean;
    error: any;
} {
    const { authState, refreshAccessToken, globalLogOutDispatch } = useContext(AuthContext) || { authState: {}, refreshAccessToken: () => { }, globalLogOutDispatch: () => { } };

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<any>(null);

    const refreshAccessTokenF = useCallback(async () => {
        try {
            const { baseURL, apiVersion } = serviceBaseURLs.pharma; // Siempre usar el servicio 'pharma' por defecto
            const url = `${baseURL}${apiVersion}auth/refresh-token`;
            const response = await axios.post(url, {}, {
                withCredentials: true,
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            return response.data.authTokenAccess;
        } catch (error) {
            if (axios.isAxiosError(error) && error.response && (error.response.status === 403 || error.response.status === 401)) {
                globalLogOutDispatch();
                alert('Sesión expirada, debe iniciar nuevamente sesión');
                return null;
            }
            throw error;
        }
    }, [globalLogOutDispatch]);

    const fetchData = useCallback(async (
        endPoint: string,
        method: string,
        queryParams?: Record<string, any>,
        data?: RequestData,
        tokenAux?: string,
        service: 'pharma' | 'on-time' = 'pharma' // Por defecto 'pharma'
    ) => {
        setLoading(true);
        setError(null);

        // Obtener baseURL y apiVersion basados en el servicio
        const { baseURL, apiVersion } = serviceBaseURLs[service] || serviceBaseURLs.pharma;

        let url = `${baseURL}${apiVersion}${endPoint}`;

        if (queryParams) {
            const queryString = new URLSearchParams(queryParams).toString();
            url += `?${queryString}`;
        }

        try {
            const tokenToUse = tokenAux || (authState?.isLoggedIn ? authState.authTokenAccess : null);

            const response = await axios.request({
                url,
                method: method.toUpperCase(),
                withCredentials: true,
                headers: {
                    'Content-Type': 'application/json',
                    ...(tokenToUse && { 'Authorization': `Bearer ${tokenToUse}` }),
                },
                data,
            });

            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error) && error.response && error.response.status === 403) {
                try {
                    if (!tokenAux) {
                        const newAccessToken = await refreshAccessTokenF();
                        if (newAccessToken) {
                            refreshAccessToken(newAccessToken);
                            const retryResponse = await axios.request({
                                url,
                                method: method.toUpperCase(),
                                withCredentials: true,
                                headers: {
                                    'Content-Type': 'application/json',
                                    'Authorization': `Bearer ${newAccessToken}`,
                                },
                                data,
                            });
                            return retryResponse.data;
                        }
                    }
                } catch (refreshError) {
                    setError(refreshError);
                    throw refreshError;
                }
            } else {
                setError(error);
                throw error;
            }
        } finally {
            setLoading(false);
        }
    }, [authState?.authTokenAccess, authState?.isLoggedIn, refreshAccessToken, refreshAccessTokenF]);

    return { fetchData, loading, error };
}
