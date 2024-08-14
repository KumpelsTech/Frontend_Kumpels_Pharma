import { useCallback, useContext, useState } from 'react';
import axios from 'axios';
import AuthContext from './auth/authContextProvider';

const BASE_URL = 'https://api.kumpels.com.co/';
const API_VERSION = 'v1/';

/**
 * Hook personalizado para realizar peticiones HTTP con manejo de autenticación automática.
 * Utiliza Axios para realizar las peticiones y gestiona automáticamente la renovación del token de acceso si es necesario.
 * 
 * @template RequestData Tipo de datos de la solicitud.
 * @template ResponseData Tipo de datos de la respuesta esperada.
 * @returns {{ fetchData: (endPoint: string, method: string, queryParams?: Record<string, any>, data?: RequestData, tokenAux?: string) => Promise<ResponseData | undefined>, loading: boolean, error: any }} Objeto con funciones y estados para realizar peticiones HTTP.
 */
export function useFetch<RequestData, ResponseData>(): { fetchData: (endPoint: string, method: string, queryParams?: Record<string, any>, data?: RequestData, tokenAux?: string) => Promise<ResponseData | undefined>; loading: boolean; error: any; } {
    const { authState, refreshAccessToken, globalLogOutDispatch } = useContext(AuthContext) || { authState: {}, refreshAccessToken: () => { }, globalLogOutDispatch: () => { } };

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<any>(null);

    /**
     * Función para refrescar el token de acceso.
     * Se utiliza internamente para renovar el token de acceso cuando es necesario.
     * 
     * @returns {Promise<string | null>} Token de acceso renovado o null si no se pudo renovar.
     */
    const refreshAccessTokenF = useCallback(async () => {
        try {
            const url = `${BASE_URL}${API_VERSION}auth/refresh-token`;
            const response = await axios.post(url, {}, {
                withCredentials: true,
                headers: {
                    'Content-Type': 'application/json',
                }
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

    /**
     * Función para realizar peticiones HTTP.
     * 
     * @param {string} endPoint Endpoint de la API al que se realiza la petición.
     * @param {string} method Método HTTP (GET, POST, PUT, DELETE, etc.).
     * @param {Record<string, any>} [queryParams] Parámetros de consulta para la URL.
     * @param {RequestData} [data] Datos a enviar en la solicitud.
     * @param {string} [tokenAux] Token de acceso opcional para esta solicitud específica.
     * @returns {Promise<ResponseData | undefined>} Promesa que resuelve con los datos de la respuesta o undefined si hay un error.
     */
    const fetchData = useCallback(async (endPoint: string, method: string, queryParams?: Record<string, any> | undefined, data?: RequestData | undefined, tokenAux?: string | undefined) => {
        setLoading(true);
        setError(null);
        let url = `${BASE_URL}${API_VERSION}${endPoint}`;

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
                data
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
                                data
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
