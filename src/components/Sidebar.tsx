import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/css/stylesComponents/sidebar.css';
import 'primeicons/primeicons.css';
import { routes, RouteI } from '../routes/routes';
import { SidebarProps } from '../interfaces/componentsInterface';

const Sidebar: React.FC<SidebarProps> = ({ isSidebarCollapsed, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const homeRoute = routes.find(route => route.name === "Home");
  const homeChildren = homeRoute?.children || [];

  const [opacity, setOpacity] = useState(1);
  const [maxWidth, setMaxWidth] = useState('250px');

  useEffect(() => {
    if (isSidebarCollapsed) {
      setOpacity(0);
      setMaxWidth('50px');
    } else {
      setMaxWidth('250px');
      setOpacity(1);
    }
  }, [isSidebarCollapsed]);

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <>
      <section className="controls" style={{ maxWidth }}>
        <div className='controls__img' style={{ padding: isSidebarCollapsed ? '10px' : '20px', minWidth: isSidebarCollapsed ? '0px' : '40px' }} >
          <img
            src={isSidebarCollapsed ? "/assets/iconReduceKumpels.svg" : "/assets/logo.svg"}
            alt="Logo de Kumpels Pharma"
          />
        </div>
        <div className='controls__button' onClick={toggleSidebar} style={{ margin: isSidebarCollapsed ? '0 auto' : '10px' }}>
          <button><i className='pi pi-angle-right'></i></button>
        </div>
      </section >

      <section className="options" style={{ maxWidth, transition: 'max-width 0.3s ease' }}>
        <ul className="options__list">
          {homeChildren.map(({ name, path, icon }: RouteI) => {
            const isActive = location.pathname.includes(path);
            return (
              <li
                key={path}
                className={`list__option ${isActive ? 'active' : ''}`}
                onClick={() => handleNavigation(`/${path}`)}
                style={{ transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', marginRight: isSidebarCollapsed ? 0 : '10px', }}
              >
                <i className={icon} style={{ marginRight: isSidebarCollapsed ? 0 : '5px' }}></i>
                <span style={{ opacity, transition: 'opacity 0.3s ease', whiteSpace: 'nowrap' }}>{!isSidebarCollapsed && name}</span>
                <i className="pi pi-angle-right" style={{ opacity, transition: 'opacity 0.3s ease' }}></i>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
};

export default Sidebar;
