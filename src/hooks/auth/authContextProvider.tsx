import React, { createContext, useReducer, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthActionEnum } from "./authActions";
import authReducer, { AuthState, defaultAuthState, UserData } from "./authReducer";
import { jwtDecode } from "jwt-decode";

/**
 * Propiedades esperadas para el componente AuthProvider.
 */
type AuthProviderProps = {
  /** Componentes hijos a los que se proveerá el contexto de autenticación. */
  children: React.ReactElement;
};

/**
 * Contexto de autenticación que provee el estado de autenticación y funciones globales.
 */
export interface AuthContext {
  /** Estado actual de autenticación. */
  authState: AuthState;
  /** Función para realizar el inicio de sesión global. */
  globalLogInDispatch: (props: UserData) => void;
  /** Función para realizar el cierre de sesión global. */
  globalLogOutDispatch: () => void;
  /** Función para refrescar el token de acceso. */
  refreshAccessToken: (props: string) => void;
}

// Creación del contexto de autenticación con un valor inicial.
const authCtx = createContext<AuthContext>({
  authState: defaultAuthState,
  globalLogInDispatch: () => { },
  globalLogOutDispatch: () => { },
  refreshAccessToken: () => { },
});

/**
 * Proveedor de contexto de autenticación que gestiona el estado de autenticación globalmente.
 * @param props Propiedades del proveedor de contexto.
 * @returns Componente que provee el contexto de autenticación a sus hijos.
 */
export const AuthContextProvider = (props: AuthProviderProps) => {
  const { children } = props;

  const [authState, authDispatch] = useReducer(authReducer, defaultAuthState);
  const [contextLoaded, setContextLoaded] = useState(false);
  const navigate = useNavigate();

  // Efecto para cargar el contexto inicial al cargar el componente.
  useEffect(() => {
    const user = localStorage.getItem("control");
    if (user) {
      const data: UserData = jwtDecode(user);
      const userData: UserData = {
        authTokenAccess: JSON.parse(user),
        id: data.id,
        role: data.role,
        permissions: data.permissions,
        name: data.name
      };
      authDispatch({ type: AuthActionEnum.LOG_IN, payload: userData });
    }
    setContextLoaded(true);
  }, []);

  // Función para el inicio de sesión global.
  const globalLogInDispatch = useCallback(
    (props: UserData) => {
      const { authTokenAccess } = props;
      const data: UserData = jwtDecode(authTokenAccess);

      authDispatch({
        type: AuthActionEnum.LOG_IN,
        payload: {
          authTokenAccess,
          role: data.role,
          permissions: data.permissions,
          id: data.id,
          name: data.name
        },
      });
      navigate("/");
    },
    [navigate]
  );

  // Función para el cierre de sesión global.
  const globalLogOutDispatch = useCallback(() => {
    authDispatch({ type: AuthActionEnum.LOG_OUT, payload: null });
    navigate("/auth/sign-in");
  }, [navigate]);

  // Función para refrescar el token de acceso.
  const refreshAccessToken = useCallback((token: string) => {
    const data: UserData = jwtDecode(token);
    authDispatch({
      type: AuthActionEnum.LOG_IN,
      payload: {
        authTokenAccess: token,
        role: data.role,
        permissions: data.permissions,
        id: data.id
      },
    });
  }, []);

  // Objeto de contexto que se proveerá a través del contexto de autenticación.
  const ctx: AuthContext = {
    authState,
    globalLogInDispatch,
    globalLogOutDispatch,
    refreshAccessToken,
  };

  return (
    <authCtx.Provider value={ctx}>
      {contextLoaded ? children : null}
    </authCtx.Provider>
  );
};

export default authCtx;
