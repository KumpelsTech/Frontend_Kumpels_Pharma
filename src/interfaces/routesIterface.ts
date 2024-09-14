import { LazyExoticComponent, ReactNode } from "react";

type JSXComponent = () => JSX.Element;

export interface RouteI {
	path: string,
	name: string,
	icon?: string,
	children?: RouteI[],
	Component: LazyExoticComponent<JSXComponent> | JSXComponent;
	requireQrAccess?: boolean,
	isOption: boolean;
}

export interface PrivateRouteProps {
	children: ReactNode; /** Los hijos que renderizará el componente PrivateRoute. */
}
