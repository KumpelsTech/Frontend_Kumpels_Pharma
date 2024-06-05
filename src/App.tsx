import { BrowserRouter } from 'react-router-dom';
import Navigation from './routes/navigation';
import { Suspense } from 'react';
import { AuthContextProvider } from './hooks/auth/authContextProvider';

function App() {

  return (
    <Suspense fallback={<span>Loading...</span>}>
      <BrowserRouter>
        <AuthContextProvider>
          <Navigation />
        </AuthContextProvider>
      </BrowserRouter>
    </Suspense>


  )
}

export default App
