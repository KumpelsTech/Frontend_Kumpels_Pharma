import { Reducer } from "react";
import { AuthAction, AuthActionEnum } from "./authActions";

/**
 * Interfaz que representa el estado de autenticación.
 */
export interface AuthState {
  /** Indica si el usuario ha iniciado sesión. */
  isLoggedIn: boolean;
  /** Token de acceso para la autenticación. */
  authTokenAccess?: string;
  /** ID del usuario. */
  id?: string;
  /** Rol del usuario. */
  role?: string[];
  /** Permisos del usuario. */
  permissions?: string[];
  /** Nombre del usuario. */
  name?: string;
}

/**
 * Interfaz que representa la estructura de datos utilizada para la autenticación de usuario.
 */
export interface UserData {
  /** Token de acceso para la autenticación. */
  authTokenAccess: string;
  /** ID del usuario. */
  id?: string;
  /** Rol del usuario. */
  role?: string[];
  /** Permisos del usuario. */
  permissions?: string[];
  /** Nombre del usuario. */
  name?: string;
}

/**
 * Estado de autenticación por defecto.
 */
export const defaultAuthState: AuthState = {
  isLoggedIn: false,
};

/**
 * Función reductora para manejar los cambios en el estado de autenticación.
 * @param state Estado actual de autenticación.
 * @param action Acción para actualizar el estado.
 * @returns Nuevo estado después de aplicar la acción.
 */
const authReducer: Reducer<AuthState, AuthAction> = (state = defaultAuthState, action) => {
  switch (action.type) {
    case AuthActionEnum.LOG_IN:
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
    case AuthActionEnum.LOG_OUT:
      localStorage.removeItem("control");
      return defaultAuthState;
    default:
      return state;
  }
};

export default authReducer;