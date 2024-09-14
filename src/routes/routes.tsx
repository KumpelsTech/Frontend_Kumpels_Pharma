import { lazy } from "react";
import { RouteI } from "../interfaces/routesIterface";

// Lazy-loaded components with static imports
const Auth = lazy(() => import("../pages/Auth/Auth"));
const Layout = lazy(() => import("../pages/Layout/LayoutBase"));
const ListUsers = lazy(() => import("../pages/modules/Kumpels-Pharma/ListUsers"));
const DetailsPatient = lazy(() => import("../pages/modules/Kumpels-Pharma/DetailsPatient"));
const Medicines = lazy(() => import("../pages/modules/Kumpels-Pharma/Medications"));
const Paraclinical = lazy(() => import("../pages/modules/Kumpels-Pharma/Paraclinical"));
const Alerts = lazy(() => import("../pages/modules/Kumpels-Pharma/Alerts"));
const Password = lazy(() => import("../pages/Auth/ResetPassword"));
const SignIn = lazy(() => import("../pages/Auth/SignIn"));
const ForgotPassword = lazy(() => import("../pages/Auth/ForgotPassword"));
const History = lazy(() => import("../pages/modules/Kumpels-Pharma/History"));
const Intervention = lazy(() => import("../pages/modules/Kumpels-Pharma/Interventios"));

// Lazy-loaded components on time
const ListUsersOnTime = lazy(() => import("../pages/modules/Kumpels-OnTime/ListUsers"));
const DetailsPatientOnTime = lazy(() => import("../pages/modules/Kumpels-OnTime/DetailsPatient"));
const DispensationOnTime = lazy(() => import("../pages/modules/Kumpels-OnTime/Dispensation"));
const DeliveryOnTime = lazy(() => import("../pages/modules/Kumpels-OnTime/Delivery"));
const ReturnsOnTime = lazy(() => import("../pages/modules/Kumpels-OnTime/Returns"));
const StatisticsOnTime = lazy(() => import("../pages/modules/Kumpels-OnTime/Statistics"));
const GeneralStatusOnTime = lazy(() => import("../pages/modules/Kumpels-OnTime/GeneralStatus"));
const ReadQrCode = lazy(() => import("../pages/modules/Kumpels-OnTime/ReadQrCode"));
const RegisterQr = lazy(() => import("../pages/modules/Kumpels-OnTime/RegisterQr"));

// General routes
export const generalRoutes: RouteI[] = [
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
                isOption: true,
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
                        isOption: false,
                    },
                    {
                        path: "paraclinical",
                        name: "Paraclínicos",
                        Component: Paraclinical,
                        isOption: false,
                    },
                    {
                        path: "alerts",
                        name: "Alertas",
                        Component: Alerts,
                        isOption: false,
                    },
                    {
                        path: "interventions",
                        name: "Intervenciones",
                        Component: Intervention,
                        isOption: false,
                    },
                    {
                        path: "history",
                        name: "Historial",
                        Component: History,
                        isOption: false,
                    },
                ],
            },
        ],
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
                isOption: false,
            },
            {
                path: "forgot-password",
                name: "ForgotPassword",
                Component: ForgotPassword,
                isOption: false,
            },
        ],
    },
    {
        path: '/reset-password/:token',
        name: 'ResetPassword',
        isOption: false,
        Component: Password,
    },
];

// On-time routes
export const onTimeRoutes: RouteI[] = [
    {
        path: "/ontime",
        name: "OnTime",
        icon: "",
        isOption: false,
        Component: Layout,
        children: [
            {
                path: "list-users",
                name: "Pacientes On Time",
                icon: "fa-solid fa-bed-pulse",
                Component: ListUsersOnTime,
                isOption: true,
            },
            {
                path: "details-patient",
                name: "Detalles del paciente",
                icon: "",
                Component: DetailsPatientOnTime,
                isOption: false,
                children: [
                    {
                        path: "dispensation",
                        name: "Dispensación",
                        Component: DispensationOnTime,
                        isOption: false,
                    },
                    {
                        path: "returns",
                        name: "Devoluciones",
                        Component: ReturnsOnTime,
                        isOption: false,
                    },
                    {
                        path: "delivery",
                        name: "Delivery",
                        Component: DeliveryOnTime,
                        isOption: false,
                    },
                ],
            },
            {
                path: "general-status",
                name: "Estado general",
                icon: "fa-solid fa-pager",
                Component: GeneralStatusOnTime,
                isOption: true,
            },
            {
                path: "statistics",
                name: "Estadísticas",
                icon: "fa-solid fa-chart-column",
                Component: StatisticsOnTime,
                isOption: true,
            },
        ],
    },
    {
        path: "/ontime/read-qr",
        name: "lectura de qr",
        icon: "fa-solid fa-chart-column",
        Component: ReadQrCode,
        isOption: false,
    },
    {
        path: "/ontime/register-qr",
        name: "registro de qr",
        icon: "fa-solid fa-chart-column",
        Component: RegisterQr,
        requireQrAccess: true,
        isOption: false,
    },
];

// Combine all routes
export const allRoutes: RouteI[] = [...generalRoutes, ...onTimeRoutes];
