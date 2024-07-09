import { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { routes } from './routes.tsx';
import AuthContext from '../hooks/auth/authContextProvider.tsx';
import PrivateRoute from './privateRoute.tsx';
import { RouteI } from '../interfaces/routesIterface.ts';

/**
 * Renderiza todas las rutas definidas en el array definido en routes.tsx.
 * @param {RouteI[]} routes Array de objetos que contiene la configuración de las rutas de la aplicación.
 * @returns {JSX.Element[]} Un array de elementos JSX que representan las rutas renderizadas.
 */
const renderRoutes = (routes: RouteI[]): JSX.Element[] => {
  const { authState } = useContext(AuthContext);

  return routes.map(({ path, Component, children }) => (
    <Route
      key={path}
      path={path}
      element={
        // Rutas públicas que pueden ser accedidas sin autenticación
        path === '/auth' || path === '/reset-password/:token' || path === 'forgot-password' || path === 'sign-in' ? (
          !authState.isLoggedIn ? (
            <Component />
          ) : (
            <Navigate to={'/'} />
          )
        ) : (
          // Rutas privadas que requieren autenticación
          <PrivateRoute>
            <Component />
          </PrivateRoute>
        )
      }
    >
      {children && renderRoutes(children)} {/* Renderiza rutas hijas recursivamente */}

      {path === '/' && <Route index element={<Navigate to="list-users" />} />} {/* Redirige a 'list-users' cuando se accede a '/' */}


    </Route>
  ));
};

/**
 * Componente de navegación que maneja la estructura y redirección de las rutas de la aplicación.
 * @returns {JSX.Element} Elemento JSX que representa el componente de navegación.
 */
const Navigation = (): JSX.Element => {
  const { authState } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/auth" element={<Navigate to={authState.isLoggedIn ? '/' : '/auth/sign-in'} />} /> {/* Ruta generica de auth */}
      {renderRoutes(routes)} {/* Renderiza todas las rutas definidas en 'routes' y aplicadas a la logica de renderRoutes */}
      <Route path="/*" element={<Navigate to={authState.isLoggedIn ? '/' : '/auth/sign-in'} />} /> {/* Ruta generica de /* */}
    </Routes>
  );
};

export default Navigation;
