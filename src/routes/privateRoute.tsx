import { useContext, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../hooks/auth/authContextProvider';

interface PrivateRouteProps {
  children: ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  
  const { authState } = useContext(AuthContext);

  if (!authState.isLoggedIn) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  return <>{children}</>;
};

export default PrivateRoute;
