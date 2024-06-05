import React, { ChangeEvent, FormEvent, useContext, useState } from 'react';
import '../../styles/css/auth.css';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import { validateEmail, validatePassword } from '../../validators/validators';
import { useFetch } from "../../hooks/useFetch";
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import AuthContext from '../../hooks/auth/authContextProvider';
import { UserData } from '../../hooks/auth/authReducer';
import { userLogin } from '../../interfaces/usersInterface';

const Auth = () => {
  const { fetchData, loading } = useFetch<userLogin, UserData>();
  const [formData, setFormData] = useState<userLogin>({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const { globalLogInDispatch } = useContext(AuthContext);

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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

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
        authTokenAccess: resp.authTokenAccess,
      });
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      setShowErrorAlert(true);
    }
  };

  const handleClickShowPassword = () => setShowPassword(show => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <section className="wrapper">
      <div className="overlay">
        <section className="wrapper__logo">
          <img src="/assets/logo.svg" alt="Logo de Kumpels Pharma" />
        </section>
        <section className="wrapper__auth">
          {showErrorAlert && (
            <Alert variant="filled" style={{ width: '100%', marginBottom: '30px' }} severity="error">
              Verifique sus datos, no se ha podido iniciar sesión
            </Alert>
          )}
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">E-mail</label>
            <FormControl fullWidth style={{ marginBottom: '40px' }}>
              <TextField
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                variant="standard"
                fullWidth
                error={!!errors.email}
                helperText={errors.email}
              />
            </FormControl>
            <FormControl fullWidth style={{ marginBottom: '50px' }}>
              <label htmlFor="standard-adornment-password">Contraseña</label>
              <TextField
                id="standard-adornment-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                variant="standard"
                fullWidth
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
              <a href="" style={{ marginTop: '15px' }}><span>Recuperar contraseña</span></a>
            </FormControl>
          </form>
        </section>
      </div>
    </section>
  );
};

export default Auth;
