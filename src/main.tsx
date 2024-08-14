import ReactDOM from 'react-dom/client'
import App from './App.js'
import { BrowserRouter } from 'react-router-dom';


const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(

    <BrowserRouter basename="/KumpelsPharma">
      <App />
    </BrowserRouter>

  );
} else {
  console.error("El elemento con ID 'root' no se encontró en el DOM.");
}
