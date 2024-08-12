import { LazyExoticComponent, lazy } from "react";
import { RouteI } from "../interfaces/routesIterface";

/**
 * Componente dinámico que carga el componente de autenticación.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente Auth.
 */
const Auth: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/*webpackChunkName: "Auth"  */ "../pages/Auth/Auth")
);

/**
 * Componente dinámico que carga el layout base.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente LayoutBase.
 */
const Layout: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/*webpackChunkName: "HomePage"  */ "../pages/Layout/LayoutBase")
);

/**
 * Componente dinámico que carga la lista de usuarios.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente ListUsers.
 */
const ListUsers: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "ListUsers" */ "../pages/modules/ListUsers")
);

/**
 * Componente dinámico que carga los detalles del paciente.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente DetailsPatient.
 */
const DetailsPatient: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "DetailsPatient" */ "../pages/modules/DetailsPatient")
);

/**
 * Componente dinámico que carga los medicamentos.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente Medicines.
 */
const Medicines: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "Medicines" */ "../pages/modules/Medications")
);

/**
 * Componente dinámico que carga los paraclínicos.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente Paraclinical.
 */
const Paraclinical: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "Paraclinical" */ "../pages/modules/Paraclinical")
);

/**
 * Componente dinámico que carga las alertas.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente Alerts.
 */
const Alerts: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "Alerts" */ "../pages/modules/Alerts")
);

/**
 * Componente dinámico que carga la configuración.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente Settings.
 */
const Settings: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "Settings" */ "../pages/modules/Settings")
);

/**
 * Componente dinámico que carga la pantalla de reseteo de contraseña.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente ResetPassword.
 */
const Password: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "ResetPassword" */ "../pages/Auth/ResetPassword")
);

/**
 * Componente dinámico que carga la pantalla de inicio de sesión.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente SignIn.
 */
const SignIn: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "SignIn" */ "../pages/Auth/SignIn")
);

/**
 * Componente dinámico que carga la pantalla de recuperación de contraseña.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente ForgotPassword.
 */
const ForgotPassword: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "ForgotPassword" */ "../pages/Auth/ForgotPassword")
);

/**
 * Componente dinámico que carga el historial.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente History.
 */
const History: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "History" */ "../pages/modules/History")
);

/**
 * Componente dinámico que carga las intervenciones.
 * @type {LazyExoticComponent<() => JSX.Element>} LazyExoticComponent que carga el componente Intervention.
 */
const Intervention: LazyExoticComponent<() => JSX.Element> = lazy(
    () => import(/* webpackChunkName: "Intervention" */ "../pages/modules/Interventios")
);



/**
 * Interfaz que define una ruta en la aplicación.
 * @interface RouteI
 * @property {string} path - La ruta especifica en la que se trabaja.
 * @property {string} name - El nombre de la ruta.
 * @property {string} [icon] - El ícono de la ruta manejado con font-awesome.
 * @property {RouteI[]} [children] - Los hijos de la ruta, si existen.
 * @property {LazyExoticComponent<JSXComponent> | JSXComponent} Component - El componente de la ruta.
 * @property {boolean} isOption - Indica si la ruta es una opción -> Se maneja con el fin de mostrarlo en el sidebar o no.
 */


/**
 * Array que contiene todas las rutas de la aplicación.
 * @type {RouteI[]}
 */
export const routes: RouteI[] = [
    {
        path: "/",
        name: "Home",
        icon: "",
        isOption: false,
        Component: Layout,
        children: [
            {
                path: "list-users",
                name: "Pacientes",
                icon: "fa-solid fa-bed-pulse",
                Component: ListUsers,
                isOption: true
            },
            {
                path: "details-patient",
                name: "Detalles del paciente",
                icon: "pi pi-address-book",
                Component: DetailsPatient,
                isOption: false,
                children: [
                    {
                        path: "medicines",
                        name: "Medicamentos",
                        Component: Medicines,
                        isOption: false
                    },
                    {
                        path: "paraclinical",
                        name: "Paraclínicos",
                        Component: Paraclinical,
                        isOption: false
                    },
                    {
                        path: "alerts",
                        name: "Alertas",
                        Component: Alerts,
                        isOption: false
                    },
                    {
                        path: "interventions",
                        name: "Intervenciones",
                        Component: Intervention,
                        isOption: false
                    },
                    {
                        path: "history",
                        name: "Historial",
                        Component: History,
                        isOption: false
                    }
                ]
            },
            {
                path: "profile",
                name: "Configuración",
                icon: "fa-solid fa-gear",
                Component: Settings,
                isOption: true,
            }
        ]
    },
    {
        path: "/auth",
        name: "Auth",
        icon: "",
        Component: Auth,
        isOption: false,
        children: [
            {
                path: "sign-in",
                name: "SignIn",
                Component: SignIn,
                isOption: false
            },
            {
                path: "forgot-password",
                name: "ForgotPassword",
                Component: ForgotPassword,
                isOption: false
            },
        ]
    },
    {
        path: '/reset-password/:token',
        name: 'ResetPassword',
        isOption: false,
        Component: Password,
    }
];
