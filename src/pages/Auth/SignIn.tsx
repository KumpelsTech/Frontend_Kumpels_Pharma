import { ChangeEvent, FormEvent, useContext, useState } from 'react';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import AuthContext from '../../hooks/auth/authContextProvider';
import { validateEmail, validatePassword } from '../../validators/validators';
import { useFetch } from "../../hooks/useFetch";
import { UserData } from '../../hooks/auth/authReducer';
import { userLogin } from '../../interfaces/usersInterface';
import { useNavigate } from 'react-router-dom';

/**
 * Componente para el inicio de sesión de usuarios.
 * 
 * Renderiza un formulario que permite a los usuarios ingresar su correo electrónico y contraseña
 * para autenticarse en la aplicación.
 * 
 * @module SignIn
 * @returns {JSX.Element} Elemento JSX que representa el formulario de inicio de sesión.
 */
const SignIn = (): JSX.Element => {

	const { fetchData, loading } = useFetch<userLogin, UserData>();

	const [formData, setFormData] = useState({ email: '', password: '' });

	const [errors, setErrors] = useState({ email: '', password: '' }); // Estado para los errores de validación

	const [showPassword, setShowPassword] = useState(false);

	const [showErrorAlert, setShowErrorAlert] = useState(false);

	const { globalLogInDispatch } = useContext(AuthContext); // Contexto de autenticación para manejar el estado global de inicio de sesión

	const navigate = useNavigate();

	/**
	 * Maneja el cambio en los campos del formulario de inicio de sesión.
	 * 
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
	 * Maneja el envío del formulario de inicio de sesión.
	 * 
	 * @function handleSubmit
	 * @param {FormEvent<HTMLFormElement>} event - Evento de envío del formulario.
	 */
	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const emailError = validateEmail(formData.email); // Validación del correo electrónico
		const passwordError = validatePassword(formData.password); // Validación de la contraseña

		if (emailError || passwordError) {
			setErrors({
				email: emailError || '',
				password: passwordError || ''
			});
			return;
		}

		try {
			const resp = await fetchData('auth/sign-in', 'POST', undefined, formData);
			globalLogInDispatch({
				authTokenAccess: resp ? resp.authTokenAccess : '',
			});
		} catch (error) {
			console.error('Error al iniciar sesión:', error);
			setShowErrorAlert(true);
		}
	};

	/**
	 * Maneja la visibilidad de la contraseña en el campo de contraseña.
	 * 
	 * @function handleClickShowPassword
	 */
	const handleClickShowPassword = () => setShowPassword(show => !show);

	/**
	 * Previene la propagación del evento de clic en el botón de la contraseña.
	 * 
	 * @function handleMouseDownPassword
	 * @param {React.MouseEvent<HTMLButtonElement>} event - Evento de clic en el botón de la contraseña.
	 */
	const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();
	};

	return (
		<section className="signin__wrapper">
			{/* Renderiza una alerta de error si showErrorAlert es verdadero */}
			{showErrorAlert && (
				<Alert variant="filled" style={{ width: '100%', marginBottom: '30px' }} severity="error">
					Verifique sus datos, no se ha podido iniciar sesión
				</Alert>
			)}
			<form onSubmit={handleSubmit}>
				<FormControl fullWidth style={{ marginBottom: '40px' }}>
					<label htmlFor="email">E-mail</label>
					<br />
					<TextField
						id="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						variant="standard"
						fullWidth
						error={!!errors.email}
						helperText={errors.email}
						placeholder='usuario@gmail.com'
					/>
				</FormControl>
				<FormControl fullWidth style={{ marginBottom: '50px' }}>
					<label htmlFor="standard-adornment-password">Contraseña</label>
					<br />
					<TextField
						id="standard-adornment-password"
						name="password"
						type={showPassword ? 'text' : 'password'}
						value={formData.password}
						onChange={handleChange}
						variant="standard"
						fullWidth
						placeholder='*******'
						error={!!errors.password}
						helperText={errors.password}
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
				</FormControl>
				<FormControl fullWidth style={{ textAlign: 'center' }}>
					<Button type="submit" style={{ margin: '0 auto' }}>
						{loading ? <CircularProgress size={24} /> : 'Iniciar Sesión'}
					</Button>
					<a href="" style={{ marginTop: '15px' }} onClick={() => { navigate(`/auth/forgot-password`) }}><span>Recuperar contraseña</span></a>
				</FormControl>
			</form>
		</section>
	);
};

export default SignIn;
