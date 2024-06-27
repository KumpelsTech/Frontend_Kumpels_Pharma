import { useCallback, useContext, useState } from 'react';
import axios from 'axios';
import AuthContext from './auth/authContextProvider';

const BASE_URL = 'http://localhost:3000/';
const API_VERSION = 'v1/';

export function useFetch<RequestData, ResponseData>() {
    const { authState, refreshAccessToken, globalLogOutDispatch } = useContext(AuthContext) || { authState: {}, refreshAccessToken: () => { }, globalLogOutDispatch: () => { } };

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<any>(null);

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

    const fetchData = useCallback(async (endPoint: string, method: string, queryParams?: Record<string, any>, data?: RequestData, tokenAux?: string): Promise<ResponseData | undefined> => {
        setLoading(true);
        setError(null);
        let url = `${BASE_URL}${API_VERSION}${endPoint}`;

        if (queryParams) {
            const queryString = new URLSearchParams(queryParams).toString();
            url += `?${queryString}`;
        }

        try {
            const tokenToUse = tokenAux || (authState?.isLoggedIn ? authState.authTokenAccess : null);

            const response = await axios.request<ResponseData>({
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
                            const retryResponse = await axios.request<ResponseData>({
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
