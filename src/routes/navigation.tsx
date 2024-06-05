import { ReactNode, useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { routes, RouteI } from "./routes.tsx";
import AuthContext from "../hooks/auth/authContextProvider.tsx";
import PrivateRoute from "./privateRoute.tsx";

const renderRoutes = (routes: RouteI[]): ReactNode => {
  const { authState } = useContext(AuthContext);
  return routes.map(({ path, Component, children }) => (

    <Route key={path} path={path} element={
      path === '/auth' ? (!authState.isLoggedIn ? <Component /> : <Navigate to={'/'}></Navigate>) : <PrivateRoute><Component /></PrivateRoute>
    }>
      {children && renderRoutes(children)}
      {path === '/' && <Route index element={<Navigate to="list-users" />} />}
    </Route>
  ));
};

const Navigation = () => {
  const { authState } = useContext(AuthContext);

  return (
    <Routes>
      {renderRoutes(routes)}
      <Route path="/*" element={<Navigate to={authState.isLoggedIn ? '/' : '/auth'} replace />} />
    </Routes>

  );
};

export default Navigation;
