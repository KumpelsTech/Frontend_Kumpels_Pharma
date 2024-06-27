import { ChangeEvent, FormEvent, useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import { validateEmail } from '../../validators/validators';
import { useFetch } from "../../hooks/useFetch";
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
	const [email, setEmail] = useState('');
	const [emailError, setEmailError] = useState('');
	const [showErrorAlert, setShowErrorAlert] = useState(false);
	const { fetchData, loading } = useFetch<{}, {}>();
	const navigate = useNavigate();


	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setEmail(event.target.value);
		setEmailError('');
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const emailError = validateEmail(email);

		if (emailError) {
			setEmailError(emailError);
			return;
		}

		try {
			await fetchData('auth/forgot-password', 'POST', undefined, { email });
			alert('Se ha enviado a tu correo las instrucciones');
			navigate('/auth/sign-in');
		} catch (error) {
			console.error('Error en la solicitud o no se ha encontrado tu correo, verifica nuevamente:', error);
			setShowErrorAlert(true);
		}
	};

	return (
		<section className="forgot_password__wrapper">
			{showErrorAlert && (
				<Alert variant="filled" style={{ width: '100%', marginBottom: '30px' }} severity="error">
					No se ha podido enviar la solicitud, si ya realizó una debe esperar 30 minutos.
				</Alert>
			)}
			<form onSubmit={handleSubmit}>
				<FormControl fullWidth style={{ marginBottom: '40px' }}>
					<label htmlFor="email">E-mail</label>
					<br />
					<TextField
						id="email"
						name="email"
						value={email}
						onChange={handleChange}
						variant="standard"
						fullWidth
						error={!!emailError}
						helperText={emailError}
						placeholder='usuario@gmail.com'
					/>
					<br />
					<small style={{ textAlign: 'center', color: '#333' }}>Te vamos a enviar un correo para que puedas recuperar tu contraseña</small>
				</FormControl>

				<FormControl fullWidth style={{ textAlign: 'center' }}>
					<Button type="submit" style={{ margin: '0 auto', maxWidth: '80%' }}>
						{loading ? <CircularProgress size={24} /> : 'Recuperar Contraseña'}
					</Button>
					<a href='' style={{ marginTop: '15px' }} onClick={() => { navigate(`/auth/sign-in`) }} ><span>Iniciar Sesión</span></a>
				</FormControl>
			</form>
		</section>
	);
};


export default ForgotPassword;
