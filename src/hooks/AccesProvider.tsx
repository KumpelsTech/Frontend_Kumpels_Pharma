import React, { createContext, useContext, useState } from 'react';


const AccessContext = createContext<{ hasAccess: boolean; setHasAccess: React.Dispatch<React.SetStateAction<boolean>> }>({
	hasAccess: false,
	setHasAccess: () => { }
});

export const AccessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [hasAccess, setHasAccess] = useState<boolean>(false);

	return (
		<AccessContext.Provider value={{ hasAccess, setHasAccess }}>
			{children}
		</AccessContext.Provider>
	);
};


export const useAccess = () => useContext(AccessContext);

export default AccessContext;
