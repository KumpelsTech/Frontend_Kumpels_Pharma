import { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { Outlet } from 'react-router-dom';
import { generalRoutes, onTimeRoutes } from '../../routes/Routes';
import { Avatar } from 'primereact/avatar';
import SearchInput from '../../components/pharma/searchInput';
import AuthContext from '../../hooks/auth/AuthContextProvider';
import { RouteI } from '../../interfaces/routesIterface';
import { useFetch } from '../../hooks/UseFetch';
import { useAccess } from '../../hooks/AccesProvider';

/**
 * Componente base que comprende de la estructura de la aplicación
 *  
 * @returns {JSX.Element} El componente Medications.
 */
const LayoutBase = (): JSX.Element => {
    const location = useLocation();
    const navigate = useNavigate();

    const [headerContent, setHeaderContent] = useState<string>('');
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
    const [isOnTime, setIsOnTime] = useState<boolean>(true);
    const [activeRoutes, setActiveRoutes] = useState<RouteI[]>([]);
    const { setHasAccess } = useAccess();
    const { authState } = useContext(AuthContext);
    const { fetchData } = useFetch<{}, {}>();
    const { globalLogOutDispatch } = useContext(AuthContext);

    useEffect(() => {
        setHasAccess(false);
        /**
         * Función para encontrar la ruta activa basada en la ubicación actual.
         * @param {RouteI[]} routes - Arreglo de rutas disponibles.
         * @param {string} pathname - Ruta actual del navegador.
         * @returns {string} Nombre de la ruta activa.
         */
        const findActiveRoute = (routes: RouteI[], pathname: string): string => {

            for (const route of routes) {

                if (pathname.startsWith('/ontime')) {

                    setIsOnTime(true);
                    if (`/ontime/${route.path}` === pathname) {
                        return route.name;
                    } else if (`/ontime/${route.path}` === '/ontime/details-patient' && pathname.startsWith('/ontime/details-patient')) {
                        return 'Detalles del paciente';
                    }
                } else {
                    setIsOnTime(false);
                }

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

        const activeRouteName = findActiveRoute(activeRoutes, location.pathname);

        setHeaderContent(activeRouteName);
    }, [location.pathname, activeRoutes]);

    useEffect(() => {
        setHasAccess(false);
        /**
         * Función para determinar las rutas activas según la ruta actual.
         */
        const setRoutesBasedOnPath = () => {
            const currentPath = location.pathname;
            if (currentPath.startsWith('/ontime')) {
                setActiveRoutes(onTimeRoutes[0].children || []);
            } else {
                setActiveRoutes(generalRoutes[0].children || []);
            }
        };

        setRoutesBasedOnPath();
    }, [location.pathname]);

    /**
     * Maneja el evento para alternar la visibilidad de la barra lateral.
     */
    const toggleSidebar = () => {
        setIsSidebarCollapsed(prevState => !prevState);
    };

    /**
     * Maneja el evento de clic en el icono de notas médicas para alternar rutas.
     */
    const handleIconClick = () => {
        const currentPath = location.pathname;

        if (currentPath.startsWith('/ontime')) {
            setActiveRoutes(generalRoutes[0].children || []);
            navigate('/');
        } else {
            setActiveRoutes(onTimeRoutes[0].children || []);
            navigate('/ontime/list-users');
        }
    };

    /**
 * Maneja el evento de clic en el icono qr para redirección.
 */
    const handleQrClick = () => {
        const currentPath = location.pathname;

        if (currentPath == '/ontime/read-qr') {
            navigate('/ontime/list-users');
        } else {

            navigate('/ontime/read-qr');
        }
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

    return (
        <div className='layout__wrapper'>
            <section className='sidebar' style={{ maxWidth: isSidebarCollapsed ? '3.125rem' : '15rem', minWidth: isSidebarCollapsed ? '3.125rem' : '15rem' }}>
                <aside className='sidebar__content' style={{ maxWidth: isSidebarCollapsed ? '3.125rem' : '15rem', minWidth: isSidebarCollapsed ? '3.125rem' : '15rem' }}> {/* 50px = 3.125rem, 250px = 15rem */}
                    <Sidebar isSidebarCollapsed={isSidebarCollapsed} routes={activeRoutes} toggleSidebar={toggleSidebar} />
                </aside>
                <button className='btn-side' style={{ padding: '0.75rem' }} onClick={toggleSidebar}><i className="fa-solid fa-chevron-right"></i></button> {/* 12px = 0.75rem */}
            </section>

            <section className='content'>
                <header className='header'>
                    <div className='option-icon' onClick={handleIconClick}>
                        <i className="fa-solid fa-notes-medical"></i>
                    </div>
                    {!isOnTime && <SearchInput />}
                    <div className='content__profile'>
                        {authState.name}
                        <Avatar icon="fa-solid fa-user-doctor" className='avatar__icon' />
                    </div>
                </header>
                <header className='header__responsive'>
                    <div className='option-icon' onClick={handleIconClick}>
                        <section className="wrapper__logo">
                            <img src="/assets/iconReduceKumpels.svg" alt="Logo de Kumpels Pharma" />
                        </section>
                    </div>
                    <div className='content__profile'>
                        <div className='option-icon' onClick={handleQrClick}>
                            <i className="fa-solid fa-qrcode" ></i>
                        </div>
                        <div className='option-icon'>
                            <button className='btn__logout' onClick={handleLogout}>
                                <i className="fa-solid fa-power-off" ></i>
                            </button>
                        </div>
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
