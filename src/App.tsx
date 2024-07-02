import { BrowserRouter } from 'react-router-dom';
import Navigation from './routes/navigation';
import { Suspense } from 'react';
import './styles/scss/main.scss'
import { AuthContextProvider } from './hooks/auth/authContextProvider';
import { UserProvider } from './hooks/contextProviderDetailsPatient';
import './config/fontawesome-free-6.5.2-web/js/solid.js'
import './config/fontawesome-free-6.5.2-web/js/fontawesome.js'

/**
 * Componente principal de la aplicación.
 * @component
 * @returns {JSX.Element} Elemento JSX.
 */
function App(): JSX.Element {
  return (
    <Suspense fallback={<span>Loading...</span>}>
      <BrowserRouter>
        <AuthContextProvider>
          <UserProvider>
            <Navigation />
          </UserProvider>
        </AuthContextProvider>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;