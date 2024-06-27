import { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { routes, RouteI } from './routes.tsx';
import AuthContext from '../hooks/auth/authContextProvider.tsx';
import PrivateRoute from './privateRoute.tsx';

const renderRoutes = (routes: RouteI[]): JSX.Element[] => {
  const { authState } = useContext(AuthContext);
  return routes.map(({ path, Component, children }) => (
    <Route
      key={path}
      path={path}
      element={
        path === '/auth' || path === '/reset-password/:token' || path === 'forgot-password' || path === 'sign-in'  ? (
          !authState.isLoggedIn ? (
            <Component />
          ) : (
            <Navigate to={'/'} />
          )
        ) : (
          <PrivateRoute>
            <Component />
          </PrivateRoute>
        )
      }
    >
      {children && renderRoutes(children)}
      {path === '/' && <Route index element={<Navigate to="list-users" />} />}
    </Route>
  ));
};

const Navigation = () => {
  const { authState } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/auth" element={<Navigate to={authState.isLoggedIn ? '/' : '/auth/sign-in'} />} />
      {renderRoutes(routes)}
      <Route path="/*" element={<Navigate to={authState.isLoggedIn ? '/' : '/auth/sign-in'} />} />
    </Routes>
  );
};

export default Navigation;
