import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import '../../styles/css/layout.css';
import { Outlet } from 'react-router-dom';
import { routes, RouteI } from '../../routes/routes';
import { Avatar } from 'primereact/avatar';
import SearchInput from '../../components/searchInput';

const LayoutBase = () => {
  const location = useLocation();
  const [headerContent, setHeaderContent] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    const findActiveRoute = (routes: RouteI[], pathname: string): string => {
      for (const route of routes) {
        if (`/${route.path}` === pathname) {
          return route.name;
        }
        if (route.children) {
          const childRoute = findActiveRoute(route.children, pathname);
          if (childRoute) {
            return childRoute;
          }
        }
      }
      return '';
    };

    const activeRouteName = findActiveRoute(routes, location.pathname);
    setHeaderContent(activeRouteName);
  }, [location.pathname]);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(prevState => !prevState);
  };

  return (
    <>
      <section className='sidebar' style={{ maxWidth: isSidebarCollapsed ? '50px' : '250px', minWidth: isSidebarCollapsed ? '50px' : '250px' }}>
        <aside className='sidebar__content' style={{ maxWidth: isSidebarCollapsed ? '50px' : '250px', minWidth: isSidebarCollapsed ? '50px' : '250px' }}>
          <Sidebar isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
        </aside>
      </section>

      <section className='content' style={{ marginLeft: isSidebarCollapsed ? '50px' : '250px' }}>
        <header className='header'>
          <div className='option-icon'>
            <i className="text-color-secondary pi pi-window-maximize" style={{fontSize:'1.2rem'}}></i>
          </div>
          <SearchInput />
          <Avatar icon="pi pi-user"  style={{ backgroundColor: '#2196F3', color: '#ffffff', borderRadius:'10px', cursor:'pointer' }} />
        </header>
        <div className='main__header__content'>
          <p>{headerContent}</p>
        </div>

        <main className='main'>
          <Outlet />
        </main>

        <footer className='footer'></footer>
      </section>
    </>
  );
};

export default LayoutBase;
