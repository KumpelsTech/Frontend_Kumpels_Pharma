import { Outlet } from 'react-router-dom';
import logoKumpelsPharma from "/assets/LogoKumpelsGris.png"
/**
 * Componente de diseño para la autenticación.
 * 
 * Este componente proporciona una estructura común para la página de autenticación.
 * Incluye un enlace al sitio web principal, el logo de la empresa y un área para el contenido dinámico
 * 
 * @module Auth
 * @returns {JSX.Element} Elemento JSX que representa el diseño de autenticación.
 */
const Auth = (): JSX.Element => {
  return (
    <section className="login__wrapper">
      <a href="https://www.kumpels.com.co" style={{ position: 'absolute', top: '10px', left: '10px', color: '#FFF', cursor: 'pointer', zIndex: '2' }}>kumpels.com.co</a>
      <div className="overlay">
        <section className="wrapper__logo">
          <img src={logoKumpelsPharma} alt="Logo de Kumpels Pharma" />
        </section>
        <section className="wrapper__auth">
          <Outlet />
        </section>
      </div>
    </section>
  );
};

export default Auth;
