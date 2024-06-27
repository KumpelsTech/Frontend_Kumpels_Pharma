
import { Outlet } from 'react-router-dom';


const Auth = () => {

  return (
    <section className="login__wrapper">
      <a href="https://www.kumpels.com.co" style={{ position: 'absolute', top: '10px', left: '10px', color: '#FFF', cursor: 'pointer', zIndex: '2' }}>kumpels.com.co</a>
      <div className="overlay">
        <section className="wrapper__logo">
          <img src="/assets/LogoKumpelsGris.png" alt="Logo de Kumpels Pharma" />
        </section>
        <section className="wrapper__auth">
          <Outlet />
        </section>
      </div>
    </section>
  );
};

export default Auth;
