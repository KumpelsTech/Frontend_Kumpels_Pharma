import React from 'react';
import { Dialog } from 'primereact/dialog';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';

interface PropsComponent {
	visible: boolean;
	onClose: () => void;
}

interface IFormInputs {
	alertRiskAgent: string;
	alertType: string;
	alertRiskLevel: string;
	alertState: string;
	alertConclusion: string;
	alertWarning: string;
}

const InterventionModal: React.FC<PropsComponent> = ({ visible, onClose }) => {
	
	const { register, handleSubmit, formState: { errors } } = useForm<IFormInputs>();

	const onSubmit: SubmitHandler<IFormInputs> = data => {
		console.log(data);
		onClose();
	};

	const riskAgentOptions = [
		{ label: 'Agente 1', value: 'agente1' },
		{ label: 'Agente 2', value: 'agente2' }
	];

	const alertTypeOptions = [
		{ label: 'Tipo 1', value: 'tipo1' },
		{ label: 'Tipo 2', value: 'tipo2' }
	];

	const alertStateOptions = [
		{ label: 'Activo', value: 'activo' },
		{ label: 'Inactivo', value: 'inactivo' }
	];

	return (
		<div className="wrapper__modal_alerts">
			<Dialog header="Creador de intervenciones" visible={visible} style={{ width: '90vw', maxWidth: '990px' }} onHide={onClose}>
				<div className='body__content_modal'>
					<form onSubmit={handleSubmit(onSubmit)}>

						<div className='row__content'>
							<div className="p-field">
								<label className='title' htmlFor="alertRiskAgent">Agentes de riesgo</label>
								<Dropdown id="alertRiskAgent" {...register("alertRiskAgent", { required: "El agente de riesgo es obligatorio" })} options={riskAgentOptions} />
								{errors.alertRiskAgent && <small className="p-error">{errors.alertRiskAgent.message}</small>}
							</div>
						</div>

						<div className='row__content'>
							<div className="p-field">
								<label className='title' htmlFor="alertType">Tipo de riesgo</label>
								<Dropdown id="alertType" {...register("alertType", { required: "El tipo de alerta es obligatorio" })} options={alertTypeOptions} />
								{errors.alertType && <small className="p-error">{errors.alertType.message}</small>}
							</div>
							<div className="p-field">
								<label className='title' htmlFor="processStage">Etapa del proceso</label>
								<Dropdown id="processStage" {...register("alertRiskLevel", { required: "El nivel de riesgo es obligatorio" })} options={alertStateOptions} />
								{errors.alertRiskLevel && <small className="p-error">{errors.alertRiskLevel.message}</small>}
							</div>
							<div className="p-field">
								<label className='title' htmlFor="personToIntervene">Persona a intervenir</label>
								<Dropdown id="personToIntervene" {...register("alertRiskLevel", { required: "El nivel de riesgo es obligatorio" })} options={alertStateOptions} />
								{errors.alertRiskLevel && <small className="p-error">{errors.alertRiskLevel.message}</small>}
							</div>
							<div className="p-field">
								<label className='title' htmlFor="actionFrame">Marco de acción</label>
								<Dropdown id="actionFrame" {...register("alertRiskLevel", { required: "El nivel de riesgo es obligatorio" })} options={alertStateOptions} />
								{errors.alertRiskLevel && <small className="p-error">{errors.alertRiskLevel.message}</small>}
							</div>
						</div>

						<div className='row__content'>
							<div className="p-field">
								<label className='title' htmlFor="alertState">Estado de la intervención</label>
								<Dropdown id="alertState" {...register("alertState", { required: "El estado de la alerta es obligatorio" })} options={alertStateOptions} />
								{errors.alertState && <small className="p-error">{errors.alertState.message}</small>}
							</div>
						</div>

						<div className='row__content'>
							<div className="p-field">
								<label className='title' htmlFor="alertWarning">Comentario</label>
								<InputTextarea id="alertWarning" {...register("alertWarning", { required: "La advertencia es obligatoria" })} className="textarea-vertical-only" />
								{errors.alertWarning && <small className="p-error">{errors.alertWarning.message}</small>}
							</div>
						</div>

						<div className="p-field content-buttons">
							<Button type="button" label="Cancelar" className="btn-cancel" onClick={onClose} />
							<Button type="submit" label="Crear intervención" className="btn-create" />
						</div>
					</form>
				</div>
			</Dialog>
		</div>
	);
};

export default InterventionModal;
