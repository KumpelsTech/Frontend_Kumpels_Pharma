import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SidebarProps } from '../interfaces/pharma/componentsInterface';
import AuthContext from '../hooks/auth/authContextProvider';
import { useFetch } from '../hooks/useFetch';
import { RouteI } from '../interfaces/routesIterface';

const Sidebar: React.FC<SidebarProps> = ({ isSidebarCollapsed, routes }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [opacity, setOpacity] = useState<number>(0); // Inicia en 0 (escondido)
  const [maxWidth, setMaxWidth] = useState<string>('50px'); // Inicia en 50px (reducido)

  const { fetchData } = useFetch<{}, { search?: string }>();
  const { globalLogOutDispatch } = useContext(AuthContext);

  // Sincronizar estilos internos cuando la prop cambia (sin localStorage)
  useEffect(() => {
    if (isSidebarCollapsed) {
      setOpacity(0);
      setMaxWidth('50px');
    } else {
      setOpacity(1);
      setMaxWidth('250px');
    }
  }, [isSidebarCollapsed]);

  const handleNavigation = (path: string) => {
    let newPath = path;
    if (location.pathname.includes('ontime')) {
      newPath = `/ontime${path}`;
    }
    navigate(newPath);
  };

  const handleLogout = async () => {
    try {
      await fetchData('auth/logout', 'POST', undefined, {});
      globalLogOutDispatch();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const getLogoSrc = () => {
    if (location.pathname.includes('ontime')) {
      return isSidebarCollapsed ? "/assets/iconReduceKumpels.svg" : "/assets/logo-kumpels-on-time-blanco.svg";
    }
    return isSidebarCollapsed ? "/assets/iconReduceKumpels.svg" : "/assets/LogoKumpelsGris.png";
  };

  return (
    <>
      <section className="controls">
        <div className='controls__img'>
          <img src={getLogoSrc()} alt="Logo" />
        </div>
      </section>

      <section className="options" style={{ transition: 'max-width 0.3s ease' }}>
        <ul className="options__list">
          {routes.map(({ name, path, icon, isOption }: RouteI) => {
            const isActive = location.pathname.includes(path) ||
              (path === 'list-users' && location.pathname.startsWith('/details-patient')) ||
              (path === 'list-users' && location.pathname.startsWith('/ontime/details-patient'));
            return (
              isOption && (
                <li
                  key={path}
                  className={` ${!isSidebarCollapsed ? "list__option" : 'list__option__reduce'} ${isActive ? 'active' : ''}`}
                  onClick={() => handleNavigation(`/${path}`)}
                  style={{ transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', marginRight: isSidebarCollapsed ? 0 : '10px' }}
                >
                  <i className={icon} style={{ marginRight: isSidebarCollapsed ? 0 : '5px' }}></i>
                  <span style={{ opacity, transition: 'opacity 0.3s ease', whiteSpace: 'nowrap' }}>{!isSidebarCollapsed && name}</span>
                  <i className="fa-solid fa-chevron-right" style={{ opacity, transition: 'opacity 0.3s ease' }}></i>
                </li>
              )
            );
          })}
        </ul>
      </section>

      <hr className='division' />

      <section className="options__end options__list" style={{ maxWidth, transition: 'max-width 0.3s ease' }}>
        <li className={` ${!isSidebarCollapsed ? "list__option" : 'list__option__reduce'}`} onClick={handleLogout}>
          <i className='fa-solid fa-right-from-bracket'></i>
          <span style={{ opacity, transition: 'opacity 0.3s ease', whiteSpace: 'nowrap' }}>{!isSidebarCollapsed && "Cerrar sesión"}</span>
        </li>
      </section>
    </>
  );
};

export default Sidebar;