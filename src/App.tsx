import { BrowserRouter } from 'react-router-dom';
import Navigation from './routes/navigation';
import { Suspense } from 'react';
import './styles/scss/main.scss'
import { AuthContextProvider } from './hooks/auth/authContextProvider';
import { UserProvider } from './hooks/contextProviderDetailsPatient';

function App() {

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


  )
}

export default App
