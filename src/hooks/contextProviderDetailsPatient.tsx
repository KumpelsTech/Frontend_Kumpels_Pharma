import React, { createContext, useContext, useState } from 'react';

interface UserContextType {
    userId: string | null;
    setUserId: (id: string | null) => void;
    episodeId: string | null;
    setEpisodeId: (id: string | null) => void;
}

type ProviderProps = {
    children: React.ReactElement;
};

const UserContext = createContext<UserContextType>({
    userId: null,
    setUserId: () => { },
    episodeId: null,
    setEpisodeId: () => { }
});

export const useUserContext = () => useContext(UserContext);

export const UserProvider = (props: ProviderProps) => {
    const { children } = props;
    const [userId, setUserId] = useState<string | null>(null);
    const [episodeId, setEpisodeId] = useState<string | null>(null);

    return (
        <UserContext.Provider value={{ userId, setUserId, episodeId, setEpisodeId }}>
            {children}
        </UserContext.Provider>
    );
};
