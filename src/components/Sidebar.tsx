import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { routes } from '../routes/routes';
import { SidebarProps } from '../interfaces/componentsInterface';
import AuthContext from '../hooks/auth/authContextProvider';
import { useFetch } from '../hooks/useFetch';
import { RouteI } from '../interfaces/routesIterface';
import logoKumpelsPharma from "/assets/LogoKumpelsGris.png"
/**
 * Sidebar Componente para la barra lateral de navegación.
 * @param {SidebarProps} props - Props para el componente Sidebar.
 */
const Sidebar: React.FC<SidebarProps> = ({ isSidebarCollapsed }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const homeRoute = routes.find(route => route.name === "Home");
  const homeChildren = homeRoute?.children || [];

  const [opacity, setOpacity] = useState(1);
  const [maxWidth, setMaxWidth] = useState('250px');

  const { fetchData } = useFetch<{}, {}>();

  const { globalLogOutDispatch } = useContext(AuthContext);

  /**
   * Efecto para ajustar el ancho y la opacidad de la barra lateral
   * basado en la propiedad `isSidebarCollapsed`.
   */
  useEffect(() => {
    if (isSidebarCollapsed) {
      setOpacity(0);
      setMaxWidth('50px');
    } else {
      setMaxWidth('250px');
      setOpacity(1);
    }
  }, [isSidebarCollapsed]);

  /**
   * Manejador para la navegación a una ruta específica.
   * @param {string} path - Ruta a la que se desea navegar.
   */
  const handleNavigation = (path: string) => {
    navigate(path);
  };

  /**
   * Manejador para cerrar sesión del usuario actual.
   * Realiza una llamada a la API para el endpoint de logout.
   */
  const handleLogout = async () => {
    try {
      await fetchData('auth/logout', 'POST', undefined, {});
      globalLogOutDispatch();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  // Filtrar las rutas que son opciones de navegación dentro de la sección principal
  const optionRoutes = homeChildren.filter(route => route.isOption);

  return (
    <>
      {/* Sección de controles */}
      <section className="controls" style={{ maxWidth }}>
        <div className='controls__img' style={{ padding: isSidebarCollapsed ? '10px' : '20px', minWidth: isSidebarCollapsed ? '0px' : '40px' }} >
          <img
            src={isSidebarCollapsed ? "/assets/iconReduceKumpels.svg" : logoKumpelsPharma}
            alt="Logo de Kumpels Pharma"
          />
        </div>
      </section>

      {/* Sección de opciones de navegación */}
      <section className="options" style={{ maxWidth, transition: 'max-width 0.3s ease' }}>
        <ul className="options__list">
          {optionRoutes.map(({ name, path, icon }: RouteI) => {
            const isActive = location.pathname.includes(path) || (path === 'list-users' && location.pathname.startsWith('/details-patient'));
            return (
              <li
                key={path}
                className={` ${!isSidebarCollapsed ? "list__option" : 'list__option__reduce'} ${isActive ? 'active' : ''}`}
                onClick={() => handleNavigation(`/${path}`)}
                style={{ transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', marginRight: isSidebarCollapsed ? 0 : '10px', }}
              >
                <i className={icon} style={{ marginRight: isSidebarCollapsed ? 0 : '5px' }}></i>
                <span style={{ opacity, transition: 'opacity 0.3s ease', whiteSpace: 'nowrap' }}>{!isSidebarCollapsed && name}</span>
                <i className="fa-solid fa-chevron-right" style={{ opacity, transition: 'opacity 0.3s ease' }}></i>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Separador */}
      <hr className='division' />

      {/* Sección final con opción de cerrar sesión */}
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
