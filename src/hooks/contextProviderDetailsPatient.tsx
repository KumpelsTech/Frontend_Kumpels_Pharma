import React, { createContext, useContext, useState } from 'react';

/**
 * Define la forma del objeto UserContext.
 */
interface UserContextType {
    userId: string | null;           // ID del usuario, o null si no está establecido
    setUserId: (id: string | null) => void;  // Función para establecer el userId
    episodeId: string | null;        // uuid del episodio, o null si no está establecido
    setEpisodeId: (id: string | null) => void;  // Función para establecer el episodeId
}

/**
 * Propiedades para el componente UserProvider.
 */
type ProviderProps = {
    children: React.ReactElement;   // Elementos hijos que serán envueltos por el proveedor
};

/**
 * Contexto para gestionar datos relacionados con el usuario.
 */
const UserContext = createContext<UserContextType>({
    userId: null,
    setUserId: () => { },
    episodeId: null,
    setEpisodeId: () => { }
});

/**
 * Permite consumir el contexto UserContext en componentes.
 */
export const useUserContext = () => useContext(UserContext);

/**
 * Proveedor que envuelve la aplicación con el contexto UserContext.
 * Proporciona los estados y funciones para gestionar los IDs de usuario y episode_of_care.
 *
 * @param {ProviderProps} props - Propiedades del proveedor, que incluyen los elementos hijos.
 * @returns {JSX.Element} El componente con el contexto UserContext proporcionado.
 */
export const UserProvider = (props: ProviderProps): JSX.Element => {
    const { children } = props;
    const [userId, setUserId] = useState<string | null>(null);
    const [episodeId, setEpisodeId] = useState<string | null>(null);

    return (
        <UserContext.Provider value={{ userId, setUserId, episodeId, setEpisodeId }}>
            {children}
        </UserContext.Provider>
    );
};
