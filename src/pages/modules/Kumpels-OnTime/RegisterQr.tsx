import { useLocation, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import { RouteI } from '../../../interfaces/routesIterface';
import { generalRoutes, onTimeRoutes } from '../../../routes/Routes';
import { useFetch } from '../../../hooks/UseFetch';
import AuthContext from '../../../hooks/auth/AuthContextProvider';
import FormRegister from '../../../components/on_time/FormRegister';

const ReadQrCode = () => {
	const location = useLocation();
	const [activeRoutes, setActiveRoutes] = useState<RouteI[]>([]);
	const navigate = useNavigate();
	const { fetchData } = useFetch<{}, {}>();
	const { globalLogOutDispatch } = useContext(AuthContext);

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

	// Datos quemados para el formulario
	const text1 = "Marlon Marín";
	const text2 = "Salida de Farmacia";
	const numberValue = 5;

	return (
		<div className='register__wrapper'>
			<section className='register__wrapper__header'>
				<div className='option-icon' onClick={handleIconClick}>
					<section className="wrapper__logo">
						<img src="/assets/iconReduceKumpels.svg" alt="Logo de Kumpels Pharma" />
					</section>
				</div>
				<div className='content__profile'>
					<div className='option-icon' onClick={handleIconClick}>
						<i className="fa-solid fa-qrcode" ></i>
					</div>
					<div className='option-icon'>
						<button className='btn__logout' onClick={handleLogout}>
							<i className="fa-solid fa-power-off" ></i>
						</button>
					</div>
				</div>
			</section>
			<section className='register__wrapper__logo'>
				<img src="/assets/logo-general.png" alt="" />
			</section>
			<section className='register__wrapper__content'>
				<FormRegister
					text1={text1}
					text2={text2}
					numberValue={numberValue}
				/>
			</section>
		</div>
	);
};

export default ReadQrCode;
