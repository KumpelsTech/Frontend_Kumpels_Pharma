import { lazy, LazyExoticComponent } from "react";




const Auth = lazy(
    () => import(/*webpackChunkName: "Auth"  */ "../pages/Auth/Auth")
);

const Layout = lazy(
    () => import(/*webpackChunkName: "HomePage"  */ "../pages/Layout/LayoutBase")
);

const ListUsers = lazy(
    () => import(/* webpackChunkName: "ListUsers" */ "../pages/modules/ListUsers")
);

const DetailsPatient = lazy(
    () => import(/* webpackChunkName: "DetailsPatient" */ "../pages/modules/DetailsPatient")
);

const Medicines = lazy(
    () => import(/* webpackChunkName: "Medicines" */ "../pages/modules/Medications")
);

const Paraclinical = lazy(
    () => import(/* webpackChunkName: "Paraclinical" */ "../pages/modules/Paraclinical")
);

const Alerts = lazy(
    () => import(/* webpackChunkName: "Alerts" */ "../pages/modules/Alerts")
);

const Settings = lazy(
    () => import(/* webpackChunkName: "DetailsPatient" */ "../pages/modules/Settings")
);

const Password = lazy(
    () => import(/* webpackChunkName: "ResetPassword" */ "../pages/Auth/ResetPassword")
);

const SignIn = lazy(
    () => import(/* webpackChunkName: "SignIn" */ "../pages/Auth/SignIn")
);

const ForgotPassword = lazy(
    () => import(/* webpackChunkName: "ForgotPassword" */ "../pages/Auth/ForgotPassword")
);


const History = lazy(
    () => import(/* webpackChunkName: "History" */ "../pages/modules/History")
);




type JSXComponent = () => JSX.Element;

export interface RouteI {
    path: string,
    name: string,
    icon?: string,
    children?: RouteI[],
    Component: LazyExoticComponent<JSXComponent> | JSXComponent;
    isOption: boolean;
}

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
