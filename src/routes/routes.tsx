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
    () => import(/* webpackChunkName: "Medicines" */ "../pages/modules/medicines")
);


const Paraclinical = lazy(
    () => import(/* webpackChunkName: "Paraclinical" */ "../pages/modules/paraclinical")
);




const Settings = lazy(
    () => import(/* webpackChunkName: "DetailsPatient" */ "../pages/modules/Settings")
);




type JSXComponent = () => JSX.Element;

export interface RouteI {
    path: string,
    name: string,
    icon?: string,
    children?: RouteI[],
    Component: LazyExoticComponent<JSXComponent> | JSXComponent;
}

export const routes: RouteI[] = [
    {
        path: "/",
        name: "Home",
        icon: "",
        Component: Layout,
        children: [
            {
                path: "list-users",
                name: "Listado de pacientes",
                icon: "pi pi-address-book",
                Component: ListUsers
            },
            {
                path: "details-patient",
                name: "Detalles del paciente",
                icon: "pi pi-address-book",
                Component: DetailsPatient,
                children: [
                    {
                        path: "medicines",
                        name: "Medicamentos",
                        Component: Medicines
                    },
                    {
                        path: "paraclinical",
                        name: "Paraclínicos",
                        Component: Paraclinical
                    }
                ]
            },
            {
                path: "profile",
                name: "Configuración",
                icon: "pi pi-cog",
                Component: Settings
            }
        ]
    },
    {
        path: "/auth",
        name: "SignIn",
        icon: "",
        Component: Auth,
    },
];
