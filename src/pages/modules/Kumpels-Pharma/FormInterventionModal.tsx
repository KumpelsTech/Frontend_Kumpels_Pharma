import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import { AutoComplete } from 'primereact/autocomplete';
import useDebounce from '../../../hooks/debounce';
import { DataPatientEnc, critSearch } from '../../../interfaces/pharma/componentsInterface';
import { useFetch } from '../../../hooks/useFetch';
import { optionsAlertsIntervention, optionsIntervention } from '../../../interfaces/pharma/alertsInterface';
import DOMPurify from 'dompurify';
import AuthContext from '../../../hooks/auth/authContextProvider';
import { Toast } from 'primereact/toast';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';

interface PropsComponent {
	visible: boolean;
	onClose: () => void;
	codeAlert: string;
}

interface IFormInputs {
	alert: string;
	stepAlert: string;
	intervention: string;
	action: string;
	status: string;
	comment: string;
}

const InterventionModal: React.FC<PropsComponent> = ({ visible, onClose, codeAlert }) => {

	const { authState } = useContext(AuthContext);

	const { userId } = useUserContext();


	const { register, handleSubmit, formState: { errors }, setValue: _setValue, reset } = useForm<IFormInputs>();

	const { fetchData: saveIntervention, loading: setSaveIntervention } = useFetch<{}, {}>();

	const [selectedPatient, setSelectedPatient] = useState('');

	const [agentData, setAgentData] = useState<string[]>([]);

	const [selectedPatientCode, setSelectedPatientCode] = useState('');

	const [dataSuggestions, setDataSuggestions] = useState<{ 'id': string, 'data': string }[]>([]);

	const { fetchData, loading: _load } = useFetch<critSearch, DataPatientEnc[]>();

	const { fetchData: options, loading: _loadIn } = useFetch<{}, optionsIntervention>();

	const { fetchData: alerts, loading: _loadA } = useFetch<{ uuid: string }, optionsAlertsIntervention[]>();

	const { fetchData: agent, loading: _agentLoading } = useFetch<{ uuid: string, source: string }, { medicationinfo: string }[]>();

	const [riskAgentOptions, setRiskAgentOptions] = useState<{ label: string, value: string, src: string }[]>([]);

	const [processStageOptions, setProcessStageOptions] = useState<{ label: string, value: string }[]>([]);
	const [interveneOptions, setInterveneOptions] = useState<{ label: string, value: string }[]>([]);
	const [actionFrameworkOptions, setActionFrameworkOptions] = useState<{ label: string, value: string }[]>([]);
	const [statusOptions, setStatusOptions] = useState<{ label: string, value: string }[]>([]);

	const [selectedAlert, setSelectedAlert] = useState('');
	const [selectedStepAlert, setSelectedStepAlert] = useState('');
	const [selectedIntervention, setSelectedIntervention] = useState('');
	const [selectedAction, setSelectedAction] = useState('');
	const [selectedStatus, setSelectedStatus] = useState('');

	const [showToast, setShowToast] = useState(true);

	const [disable, setDisable] = useState(false);

	const toast = useRef<Toast>(null);

	const showSuccess = () => {
		if (toast.current) {
			toast.current.show({ severity: 'success', summary: 'Intervensión creada', detail: 'Se ha guardado la información', life: 300 });
		}
	}

	const onSubmit: SubmitHandler<IFormInputs> = async (data) => {
		setDisable(true);
		const cleanedData = {
			alertWarning: DOMPurify.sanitize(data.comment)
		};

		let formData;

		if (codeAlert !== '' && userId !== '') {
			formData = {
				patient: userId,
				alert: codeAlert,
				stepAlert: parseInt(selectedStepAlert),
				intervention: parseInt(selectedIntervention),
				action: parseInt(selectedAction),
				status: parseInt(selectedStatus),
				comment: cleanedData.alertWarning,
				user: authState.id
			};
		} else {
			formData = {
				patient: selectedPatientCode,
				alert: selectedAlert,
				stepAlert: parseInt(selectedStepAlert),
				intervention: parseInt(selectedIntervention),
				action: parseInt(selectedAction),
				status: parseInt(selectedStatus),
				comment: cleanedData.alertWarning,
				user: authState.id
			};
		}



		try {
			const response = await saveIntervention('patients/alerts/save-generate-intervention', 'POST', undefined, formData);
			if (response) {
				showSuccess();
				setShowToast(true);

				setTimeout(() => {
					onClose();
					setDisable(false);
				}, 400);
			}
		} catch (error) {
			console.error('Error fetching alert options:', error);
		}
	};



	const resetForm = () => {
		setSelectedPatient('');
		setAgentData([]);
		setSelectedPatientCode('');
		setDataSuggestions([]);
		setRiskAgentOptions([]);
		setSelectedAlert('');
		setSelectedStepAlert('');
		setSelectedIntervention('');
		setSelectedAction('');
		setSelectedStatus('');
		reset();
	};

	useEffect(() => {
		if (visible) {
			resetForm();
		}
	}, [visible]);

	useEffect(() => {
		const fetchOptions = async () => {
			try {
				const response = await options('patients/alerts/get-options-intervention', 'GET');
				if (response) {
					setProcessStageOptions(response.processStage.map((option: any) => ({ label: option.display, value: option.id })));
					setInterveneOptions(response.intervene.map((option: any) => ({ label: option.display, value: option.id })));
					setActionFrameworkOptions(response.actionFramework.map((option: any) => ({ label: option.display, value: option.id })));
					setStatusOptions(response.status.map((option: any) => ({ label: option.display, value: option.id })));
				}
			} catch (error) {
				console.error('Error fetching options:', error);
			}
		};

		fetchOptions();
	}, [options]);

	const debouncedSearch = useDebounce(async (event: any) => {
		const data = await fetchData('patients/search-patient-options', 'POST', undefined, { "pattern": event.query });
		if (data) {
			if (data.length >= 1) {
				const sug: { 'code': string, 'id': string, 'data': string }[] = [];
				data.map(resp => {
					sug.push({ 'code': resp.uuid, 'id': resp.episode, 'data': resp.full_name });
				});
				setDataSuggestions(sug);
			} else {
				setDataSuggestions([]);
			}
		} else {
			setDataSuggestions([]);
		}
	}, 300);

	const itemTemplate = (item: { id: string, data: string }) => {
		return (
			<div className="flex align-items-center">
				<div id={item.id}>{item.data}</div>
			</div>
		);
	};

	const onPatientSelect = (e: any) => {
		setSelectedPatient(e.value.data);
		setSelectedPatientCode(e.value.code);
		if (e.value.id) {
			const getPres = async () => {
				const resp = await alerts('patients/alerts/get-alerts-option-intervention', 'POST', undefined, { uuid: e.value.code });
				if (resp) {
					const alertOptions = resp.map(option => ({
						label: option.alert,
						value: option.code,
						src: option.source
					}));
					setRiskAgentOptions(alertOptions);
					setAgentData([]);
				}
			};
			getPres();
		}
	};

	const onAlertSelect = async (event: { value: string }) => {
		const alertCode = event.value;
		setSelectedAlert(alertCode);

		const selectedOption = riskAgentOptions.find(option => option.value === alertCode);
		if (selectedOption) {
			const resp = await agent('patients/alerts/get-agents-option-intervention', 'POST', undefined, { uuid: alertCode, source: selectedOption.src });
			if (resp) {
				const datAgent: string[] = [];
				resp.map(dat => {
					datAgent.push(dat.medicationinfo);
				});
				setAgentData(datAgent);
			}
		}
	};

	return (
		<div className="wrapper__modal_alerts">

			<Dialog className='dialog__intervention' header="Creador de intervenciones" visible={visible} style={{ width: '90vw', maxWidth: '990px' }} onHide={onClose}>
				{
					showToast && (
						<Toast ref={toast} style={{ zIndex: '1000' }} />
					)
				}
				<div className='body__content_modal intervention_content'>
					<form onSubmit={handleSubmit(onSubmit)}>
						{
							codeAlert === '' && userId === '' ? (
								<>
									<div className='row__content'>
										<div className="p-field" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '50%' }}>
											<label style={{ marginTop: '10px' }} className='title' htmlFor="alertPatient">Paciente</label>
											<AutoComplete style={{ width: '100%' }} id="alertPatient" className='autocomplete_patient' field="name" value={selectedPatient} suggestions={dataSuggestions}
												completeMethod={debouncedSearch} onChange={(e) => { setSelectedPatient(e.value); setDataSuggestions([]); }} itemTemplate={itemTemplate} onSelect={onPatientSelect} />
										</div>
										<div className="p-field" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '50%' }}>
											<label className='title' htmlFor="alert">Alerta</label>
											<Dropdown id="alert" {...register("alert", { required: "Debe seleccionar una alerta" })} value={selectedAlert} options={riskAgentOptions} onChange={e => onAlertSelect(e)} optionLabel="label" optionValue="value" />
											{errors.alert && <small className="p-error">{errors.alert.message}</small>}
										</div>
									</div>

									<div className='row__content' style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px' }}>
										<div className="p-field">
											<label className='title' htmlFor="alert">Agentes de riesgo</label>
											<ul className="risk-agents-list">
												{agentData.map((agent, index) => (
													<li key={index}>{agent}</li>
												))}
												{agentData.length === 0 && (
													<li className="no-agents">No hay agentes de riesgo disponibles</li>
												)}
											</ul>
										</div>
									</div>
								</>
							) : <>
							</>
						}

						<div className='row__content'>
							<div className="p-field">
								<label className='title' htmlFor="alertRiskLevel">Etapa del proceso</label>
								<Dropdown id="alertRiskLevel" {...register("stepAlert", { required: "El nivel de riesgo es obligatorio" })} value={selectedStepAlert} options={processStageOptions} onChange={e => setSelectedStepAlert(e.value)} optionLabel="label" optionValue="value" />
								{errors.stepAlert && <small className="p-error">{errors.stepAlert.message}</small>}
							</div>
						</div>

						<div className='row__content'>
							<div className="p-field">
								<label className='title' htmlFor="personToIntervene">Persona a intervenir</label>
								<Dropdown id="personToIntervene" {...register("intervention", { required: "La persona a intervenir es obligatoria" })} value={selectedIntervention} options={interveneOptions} onChange={e => setSelectedIntervention(e.value)} optionLabel="label" optionValue="value" />
								{errors.intervention && <small className="p-error">{errors.intervention.message}</small>}
							</div>
							<div className="p-field">
								<label className='title' htmlFor="actionFrame">Marco de acción</label>
								<Dropdown id="actionFrame" {...register("action", { required: "El marco de acción es obligatorio" })} value={selectedAction} options={actionFrameworkOptions} onChange={e => setSelectedAction(e.value)} optionLabel="label" optionValue="value" />
								{errors.action && <small className="p-error">{errors.action.message}</small>}
							</div>
						</div>

						<div className='row__content'>
							<div className="p-field">
								<label className='title' htmlFor="alertState">Estado de la intervención</label>
								<Dropdown id="alertState" {...register("status", { required: "El estado de la alerta es obligatorio" })} value={selectedStatus} options={statusOptions} onChange={e => setSelectedStatus(e.value)} optionLabel="label" optionValue="value" />
								{errors.status && <small className="p-error">{errors.status.message}</small>}
							</div>
						</div>

						<div className='row__content'>
							<div className="p-field">
								<label className='title' htmlFor="alertWarning">Comentario</label>
								<InputTextarea id="alertWarning" {...register("comment", {
									required: "El comentario es obligatorio",
									maxLength: { value: 250, message: 'El máximo permitido es de 250 caracteres' }
								})} className="textarea-vertical-only" />
								{errors.comment && <small className="p-error">{errors.comment.message}</small>}
							</div>
						</div>

						<div className="p-field content-buttons">
							<Button type="button" label="Cancelar" className="btn-cancel" onClick={onClose} disabled={setSaveIntervention} />
							<Button type="submit" label="Crear intervención" className="btn-create" loading={disable} />
						</div>
					</form>
				</div>
			</Dialog>

		</div>
	);
};

export default InterventionModal;
