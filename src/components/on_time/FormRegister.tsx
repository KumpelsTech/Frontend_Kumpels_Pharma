import React from 'react';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';

interface FormRegisterProps {
	text1: string;
	text2: string;
	numberValue: number;
}

const FormRegister: React.FC<FormRegisterProps> = ({ text1, text2, numberValue }) => {
	const [input1, setInput1] = React.useState(text1);
	const [input2, setInput2] = React.useState(text2);
	const [numericInput, setNumericInput] = React.useState<number | null>(0);
	const [currentDateTime, setCurrentDateTime] = React.useState<string>(new Date().toLocaleString());

	const handleRegister = () => {
		// Lógica para el registro
		console.log('Registrado:', { input1, input2, numericInput });
	};

	const handleContinue = () => {
		// Lógica para continuar sin registrar
		console.log('Continuar sin registrar');
	};

	return (
		<div className="form__register__wrapper">
			<div className="form__register__wrapper__info">
				<span><strong>{text1}</strong></span>
				<span><strong>{currentDateTime}</strong></span>
				<span><strong>{text2}</strong></span>
			</div>

			<div className="form__register__wrapper__option">
				<button className='btn'>Entrega</button>
				<button className='btn'>Devolución</button>
			</div>

			<span><strong>Agrega la temperatura de la nevera:</strong></span>

			<div className="form__register__wrapper__field">
				<InputNumber
					id="numericInput"
					value={numericInput}
					onValueChange={(e) => setNumericInput(e.value || null)}
					placeholder='Ingresa un valor númerico'
					className="custom-input"
				/>
			</div>

			<div className="form__register__wrapper__option">
				{Array.from({ length: numberValue }, (_, index) => (
					<button key={index} className='btn'>Línea {index + 1}</button>
				))}
			</div>

			<div className="form__register__wrapper__options">
				<Button label="Registrar" icon="pi pi-check" onClick={handleRegister} className="btn btn-success" />
				<Button label="Continuar sin registrar" onClick={handleContinue} className="btn" />
			</div>
		</div>
	);
};

export default FormRegister;
