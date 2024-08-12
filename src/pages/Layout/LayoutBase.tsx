import { useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { Outlet } from 'react-router-dom';
import { routes } from '../../routes/routes';
import { Avatar } from 'primereact/avatar';
import SearchInput from '../../components/searchInput';
import AuthContext from '../../hooks/auth/authContextProvider';
import { RouteI } from '../../interfaces/routesIterface';

/**
 * Componente base que comprende de la estructura de la aplicación
 *  
 * @returns {JSX.Element} El componente Medications.
 */
const LayoutBase = (): JSX.Element => {
    const location = useLocation();

    const [headerContent, setHeaderContent] = useState<string>('');

    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

    const { authState } = useContext(AuthContext);

    useEffect(() => {
        /**
         * Función para encontrar la ruta activa basada en la ubicación actual.
         * @param {RouteI[]} routes - Arreglo de rutas disponibles.
         * @param {string} pathname - Ruta actual del navegador.
         * @returns {string} Nombre de la ruta activa.
         */
        const findActiveRoute = (routes: RouteI[], pathname: string): string => {
            for (const route of routes) {
                if (`/${route.path}` === pathname) {
                    return route.name;
                }

                if (`/${route.path}` === '/details-patient' && pathname.startsWith('/details-patient')) {
                    return 'Detalles del paciente';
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

    /**
     * Maneja el evento para alternar la visibilidad de la barra lateral.
     */
    const toggleSidebar = () => {
        setIsSidebarCollapsed(prevState => !prevState);
    };

    return (
        <div className='layout__wrapper'>
            <section className='sidebar' style={{ maxWidth: isSidebarCollapsed ? '50px' : '250px', minWidth: isSidebarCollapsed ? '50px' : '250px' }}>
                <aside className='sidebar__content' style={{ maxWidth: isSidebarCollapsed ? '50px' : '250px', minWidth: isSidebarCollapsed ? '50px' : '250px' }}>
                    <Sidebar isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
                </aside>
                <button className='btn-side' style={{ padding: '12px' }} onClick={toggleSidebar}><i className="fa-solid fa-chevron-right"></i></button>
            </section>

            <section className='content'>
                <header className='header'>
                    <div className='option-icon'>
                        <i className="fa-solid fa-notes-medical" style={{ fontSize: '1.2rem' }}></i>
                    </div>
                    <SearchInput />
                    <div className='content__profile'>
                        {authState.name}
                        <Avatar icon="fa-solid fa-user-doctor" style={{ backgroundColor: '#f3f3f3', color: '#333', border: '2px solid #ddd', borderRadius: '10px', cursor: 'pointer' }} />
                    </div>
                </header>
                <div className='main__header__content'>
                    <p>{headerContent}</p>
                </div>

                <main className='main'>
                    <Outlet />
                </main>

                <footer className='footer'></footer>
            </section>
        </div>
    );
};

export default LayoutBase;
