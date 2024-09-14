import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SidebarProps } from '../interfaces/pharma/componentsInterface';
import AuthContext from '../hooks/auth/AuthContextProvider';
import { useFetch } from '../hooks/UseFetch';
import { RouteI } from '../interfaces/routesIterface';

/**
 * Sidebar Componente para la barra lateral de navegación.
 * @param {SidebarProps} props - Props para el componente Sidebar.
 */
const Sidebar: React.FC<SidebarProps> = ({ isSidebarCollapsed, routes }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [opacity, setOpacity] = useState<number>(1);
  const [maxWidth, setMaxWidth] = useState<string>('');

  const { fetchData } = useFetch<{}, {}>();
  const { globalLogOutDispatch } = useContext(AuthContext);

  // Cargar el estado de colapso desde localStorage
  useEffect(() => {
    const storedSidebarState = localStorage.getItem('isSidebarCollapsed');
    if (storedSidebarState !== null) {
      const isCollapsed = JSON.parse(storedSidebarState);
      setMaxWidth(isCollapsed ? '50px' : '250px');
      setOpacity(isCollapsed ? 0 : 1);
    }
  }, []);

  // Guardar el estado del sidebar en localStorage al cambiar `isSidebarCollapsed`
  useEffect(() => {
    localStorage.setItem('isSidebarCollapsed', JSON.stringify(isSidebarCollapsed));
    if (isSidebarCollapsed) {
      setOpacity(0);
      setMaxWidth('50px');
    } else {
      setMaxWidth('250px'); // Mantener el tamaño en '250px'
      setOpacity(1);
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
      {/* Sección de controles */}
      <section className="controls">
        <div className='controls__img'>
          <img
            src={getLogoSrc()}
            alt="Logo de Kumpels Pharma"
          />
        </div>
      </section>

      {/* Sección de opciones de navegación */}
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
          <span style={{ opacity, transition: 'opacity 0.3s ease', whiteSpace: 'nowrap' }}>Cerrar sesión</span>
          <div></div>
        </li>
      </section>
    </>
  );
};

export default Sidebar;
