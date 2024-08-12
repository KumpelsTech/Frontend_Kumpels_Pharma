import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../hooks/auth/authContextProvider';
import { PrivateRouteProps } from '../interfaces/routesIterface';


/**
 * Componente que redirige a la página de inicio de sesión si el usuario no está autenticado.
 * @param {PrivateRouteProps} props Propiedades del componente PrivateRoute.
 * @returns {JSX.Element} Elemento JSX que renderiza los hijos si el usuario está autenticado, de lo contrario redirige a la página de inicio de sesión.
 */
const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }: PrivateRouteProps): JSX.Element => {
  const { authState } = useContext(AuthContext);

  if (!authState.isLoggedIn) {
    return <Navigate to="/auth/sign-in" replace />; /** Redirige a la página de inicio de sesión si el usuario no está autenticado. */
  }

  return <>{children}</>; /** Renderiza los hijos si el usuario está autenticado. */
};

export default PrivateRoute;
