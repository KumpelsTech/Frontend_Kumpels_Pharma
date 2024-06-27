import React, { createContext, useReducer, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthActionEnum } from "./authActions";
import authReducer, { AuthState, defaultAuthState, UserData } from "./authReducer";
import { jwtDecode } from "jwt-decode";

type AuthProviderProps = {
  children: React.ReactElement;
};

export interface AuthContext {
  authState: AuthState;
  globalLogInDispatch: (props: UserData) => void;
  globalLogOutDispatch: () => void;
  refreshAccessToken: (props: string) => void;
}

const authCtx = createContext<AuthContext>({
  authState: defaultAuthState,
  globalLogInDispatch: () => { },
  globalLogOutDispatch: () => { },
  refreshAccessToken: () => { },
});

export const AuthContextProvider = (props: AuthProviderProps) => {
  const { children } = props;

  const [authState, authDispatch] = useReducer(authReducer, defaultAuthState);

  const [contextLoaded, setContextLoaded] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("control");
    if (user) {
      const data: UserData = jwtDecode(user);
      const userData: UserData = { authTokenAccess: JSON.parse(user), id: data.id, role: data.role, permissions: data.permissions, name: data.name };
      authDispatch({ type: AuthActionEnum.LOG_IN, payload: userData });
    }
    setContextLoaded(true);
  }, []);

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

  const globalLogOutDispatch = useCallback(() => {
    authDispatch({ type: AuthActionEnum.LOG_OUT, payload: null });
    navigate("/auth");
  }, [navigate]);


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
  },
    []);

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
