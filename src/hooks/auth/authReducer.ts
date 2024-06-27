// authReducer.ts
import { Reducer } from "react";
import { AuthAction, AuthActionEnum } from "./authActions";

export interface AuthState {
  isLoggedIn: boolean;
  authTokenAccess?: string;
  id?: string;
  role?: string;
  permissions?: string;
  name?: string;
}

export interface UserData {
  authTokenAccess: string;
  id?: string
  role?: string;
  permissions?: string,
  name?: string
}

export const defaultAuthState: AuthState = {
  isLoggedIn: false,
};

const authReducer: Reducer<AuthState, AuthAction> = (state, action) => {
  if (action.type === AuthActionEnum.LOG_IN) {
    localStorage.setItem("control", JSON.stringify(action.payload.authTokenAccess));
    return {
      ...state,
      isLoggedIn: true,
      authTokenAccess: action.payload.authTokenAccess,
      role: action.payload.role,
      permissions: action.payload.permissions,
      id: action.payload.id,
      name: action.payload.name
    };
  }

  if (action.type === AuthActionEnum.LOG_OUT) {
    localStorage.removeItem("control");
    return defaultAuthState;
  }

  return state;

};



export default authReducer;
