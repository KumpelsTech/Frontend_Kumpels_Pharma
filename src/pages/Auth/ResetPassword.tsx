import React, { ChangeEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import FormControl from '@mui/material/FormControl';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { validatePassword } from '../../validators/validators';
import { userPassword } from '../../interfaces/usersInterface';
import { useFetch } from '../../hooks/useFetch';
import logoKumpelsPharma from "/assets/LogoKumpelsGris.png";
/**
* Componente para restablecer la contraseña de un usuario utilizando un token.
* @module ResetPassword
* @returns {JSX.Element} Elemento JSX que representa la interfaz de restablecimiento de contraseña.
*/
const ResetPassword = (): JSX.Element => {
	
	const { token } = useParams(); // Token de reinicio de contraseña obtenido de los parámetros de la URL

	const [showErrorAlert, setShowErrorAlert] = useState(false);

	const [loading, setLoading] = useState(false);

	const [showPassword, setShowPassword] = useState(false);

	const [formData, setFormData] = useState<userPassword>({ password: '', confirmPassword: '' });

	const [errors, setErrors] = useState({ password: '' });

	const { fetchData, loading: load } = useFetch();

	const { fetchData: pass, loading: loadPass } = useFetch(); 
	
	const navigate = useNavigate();
	

	/**
	 * Maneja el cambio en los campos del formulario.
	 * @function handleChange
	 * @param {ChangeEvent<HTMLInputElement>} event - Evento de cambio de valor en el input.
	 */
	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = event.target;
		setFormData(prevFormData => ({
			...prevFormData,
			[name]: value
		}));
		setErrors(prevErrors => ({
			...prevErrors,
			[name]: ''
		}));
	};

	/**
	 * Verifica la validez del token al cargar el componente.
	 * Redirige al usuario si el token es inválido o ha expirado.
	 * @function useEffect
	 */
	useEffect(() => {
		const verifyToken = async () => {
			const resp = await fetchData('auth/verify-reset-token', 'GET', undefined, {}, token);
			if (!resp) {
				navigate('/auth');
				alert('El link ha caducado o es incorrecto, vuelve a solicitar la recuperación.');
			}
			setLoading(false);
		};
		verifyToken();
	}, [fetchData]);

	/**
	 * Maneja la visibilidad de la contraseña.
	 * @function handleClickShowPassword
	 */
	const handleClickShowPassword = () => {
		setShowPassword(!showPassword);
	};

	/**
	 * Prevención del comportamiento por defecto en el evento de click sobre el campo de contraseña.
	 * @function handleMouseDownPassword
	 * @param {React.MouseEvent<HTMLButtonElement>} event - Evento de click sobre el botón de la contraseña.
	 */
	const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();
	};

	/**
	 * Maneja el envío del formulario para restablecer la contraseña del usuario.
	 * @function handleSubmit
	 * @param {React.FormEvent<HTMLFormElement>} e - Evento de envío del formulario.
	 */
	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			const passwordError = validatePassword(formData.password);

			if (passwordError) {
				setErrors({
					password: passwordError || ''
				});
				return;
			}

			if (formData.password !== formData.confirmPassword) {
				setShowErrorAlert(true);
				return;
			}

			setLoading(true);

			const resp = await pass('auth/reset-password', 'PATCH', undefined, { password: formData.password, confirmPassword: formData.confirmPassword }, token);

			if (resp) {
				alert('Contraseña restablecida correctamente');
				navigate('/auth/sign-in');
			} else {
				setShowErrorAlert(true);
				setLoading(false);
			}
		} catch (error) {
			console.error('Error al resetear contraseña:', error);
			setLoading(false);
			setShowErrorAlert(true);
		}
	};

	return (
		<section className="login__wrapper">
			<a href="https://www.kumpels.com.co" style={{ position: 'absolute', top: '10px', left: '10px', color: '#FFF', cursor: 'pointer', zIndex: '2' }}>kumpels.com.co</a>
			<div className="overlay">
				<section className="wrapper__logo">
					<img src={logoKumpelsPharma} alt="Logo de Kumpels Pharma" />
				</section>
				<section className="wrapper__auth">
					{showErrorAlert && (
						<Alert variant="filled" style={{ marginBottom: '20px' }} severity="error">
							Las contraseñas no coinciden, verifique nuevamente.
						</Alert>
					)}
					<form onSubmit={handleSubmit}>
						<FormControl fullWidth style={{ marginBottom: '20px' }}>
							<br />
							<TextField
								id="password"
								name="password"
								type={showPassword ? 'text' : 'password'}
								value={formData.password}
								onChange={handleChange}
								variant="standard"
								fullWidth
								error={!!errors.password}
								helperText={errors.password}
								placeholder="Ingresa tu nueva contraseña"
								InputProps={{
									endAdornment: (
										<InputAdornment position="end">
											<IconButton
												aria-label="toggle password visibility"
												onClick={handleClickShowPassword}
												onMouseDown={handleMouseDownPassword}
											>
												{showPassword ? <Visibility /> : <VisibilityOff />}
											</IconButton>
										</InputAdornment>
									)
								}}
							/>
							<br />
							<br />
						</FormControl>
						<FormControl fullWidth style={{ marginBottom: '30px' }}>
							<TextField
								id="confirmPassword"
								name="confirmPassword"
								type="password"
								value={formData.confirmPassword}
								onChange={handleChange}
								variant="standard"
								error={!!errors.password}
								helperText={errors.password}
								fullWidth
								placeholder="Confirma tu nueva contraseña"
							/>
							<br />
						</FormControl>
						<FormControl fullWidth style={{ textAlign: 'center' }}>
							<Button type="submit" variant="contained" color="primary" disabled={loading} style={{ width: '85%' }}>
								{loading ? <CircularProgress size={24} /> : 'Restablecer contraseña'}
							</Button>
							<br />
							<a href="/" style={{ marginTop: '15px' }}><span>Iniciar sesión</span></a>
						</FormControl>
					</form>
				</section>
			</div>
		</section>
	);
};


export default ResetPassword;