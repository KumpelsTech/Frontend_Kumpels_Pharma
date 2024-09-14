import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../hooks/auth/AuthContextProvider';
import AccessContext  from "../hooks/AccesProvider";

interface PrivateRouteProps {
  children: React.ReactNode;
  requireQrAccess?: boolean; 
}

/**
 * Componente que redirige a la página de inicio de sesión si el usuario no está autenticado o no tiene acceso basado en QR.
 * @param {PrivateRouteProps} props Propiedades del componente PrivateRoute.
 * @returns {JSX.Element} Elemento JSX que renderiza los hijos si el usuario está autenticado y tiene acceso basado en QR, de lo contrario redirige a la página de inicio de sesión.
 */
const PrivateRoute: React.FC<PrivateRouteProps> = ({ children, requireQrAccess }: PrivateRouteProps): JSX.Element => {
  const { authState } = useContext(AuthContext);
  const { hasAccess } = useContext(AccessContext); // Asegúrate de ajustar la verificación según tu implementación

  if (!authState.isLoggedIn) {
    return <Navigate to="/auth/sign-in" replace />; // Redirige si el usuario no está autenticado
  }

  if (requireQrAccess && !hasAccess) {
    return <Navigate to="/ontime/read-qr" replace />; // Redirige a la página de lectura del QR si no tiene acceso
  }

  return <>{children}</>; // Renderiza los hijos si el usuario está autenticado y tiene acceso basado en QR
};

export default PrivateRoute;
