
export const validateEmail = (email: string): string | null => {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!email) {
		return 'El email es obligatorio';
	}
	if (!emailRegex.test(email)) {
		return 'El email no es válido';
	}
	return null;
};

export const validatePassword = (password: string): string | null => {
	if (!password) {
		return 'La contraseña es obligatoria';
	}

	if (password.length < 8) {
		return 'La contraseña debe tener al menos 8 caracteres';
	}

	const lowercaseRegex = /[a-z]/;
	const uppercaseRegex = /[A-Z]/;
	const specialCharRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

	if (!lowercaseRegex.test(password)) {
		return 'La contraseña debe contener al menos una letra minúscula';
	}

	if (!uppercaseRegex.test(password)) {
		return 'La contraseña debe contener al menos una letra mayúscula';
	}

	if (!specialCharRegex.test(password)) {
		return 'La contraseña debe contener al menos un carácter especial';
	}

	return null;
};
