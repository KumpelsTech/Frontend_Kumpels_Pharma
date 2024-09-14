import { Outlet } from 'react-router-dom';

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

      <div className="overlay">
        <div className='btn__page'>
          <a href="https://www.kumpels.com.co" style={{ position: 'absolute', top: '10px', left: '10px', color: '#FFF', cursor: 'pointer', zIndex: '2' }}>kumpels.com.co</a>
        </div>
        <section className="wrapper__logo">
          <img src="/assets/logo-general.png" alt="Logo de Kumpels Pharma" />
        </section>
        <section className="wrapper__auth">
          <Outlet />
        </section>
      </div>
    </section>
  );
};

export default Auth;
