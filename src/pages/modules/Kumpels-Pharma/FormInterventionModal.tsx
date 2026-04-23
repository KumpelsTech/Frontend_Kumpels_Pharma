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
	const { register, handleSubmit, reset } = useForm<IFormInputs>();
	const { fetchData: saveIntervention } = useFetch<{}, { status: string }>();

	// --- ESTADOS DE SELECCIÓN ---
	const [selectedPatient, setSelectedPatient] = useState('');
	const [selectedPatientCode, setSelectedPatientCode] = useState('');
	const [selectedAlert, setSelectedAlert] = useState('');
	const [selectedStepAlert, setSelectedStepAlert] = useState('');
	const [selectedIntervention, setSelectedIntervention] = useState('');
	const [selectedAction, setSelectedAction] = useState('');
	const [selectedStatus, setSelectedStatus] = useState('');

	// --- ESTADOS DE DATOS ---
	const [dataSuggestions, setDataSuggestions] = useState<any[]>([]);
	const [agentData, setAgentData] = useState<string[]>([]);
	const [riskAgentOptions, setRiskAgentOptions] = useState<{ label: string, value: string, src: string }[]>([]);

	// Opciones para Dropdowns (Restauradas)
	const [processStageOptions, setProcessStageOptions] = useState<any[]>([]);
	const [interveneOptions, setInterveneOptions] = useState<any[]>([]);
	const [actionFrameworkOptions, setActionFrameworkOptions] = useState<any[]>([]);
	const [statusOptions, setStatusOptions] = useState<any[]>([]);

	const [disable, setDisable] = useState(false);
	const toast = useRef<Toast>(null);

	const { fetchData } = useFetch<critSearch, DataPatientEnc[]>();
	const { fetchData: options } = useFetch<{}, optionsIntervention>();
	const { fetchData: alerts } = useFetch<{ uuid: string }, optionsAlertsIntervention[]>();
	const { fetchData: agent } = useFetch<{ uuid: string, source: string }, { medicationinfo: string }[]>();

	const onSubmit: SubmitHandler<IFormInputs> = async (data) => {
		const finalPatient = (codeAlert !== '' && userId !== '') ? userId : selectedPatientCode;
		const finalAlert = (codeAlert !== '' && userId !== '') ? codeAlert : selectedAlert;

		// Validación manual antes de mandar al server
		if (!selectedAction || parseInt(selectedAction) <= 0) {
			toast.current?.show({
				severity: 'error',
				summary: 'Campo obligatorio',
				detail: 'Debe seleccionar un Marco de Acción',
				life: 3000
			});
			return;
		}

		setDisable(true);

		const formData = {
			patient: finalPatient,
			alert: finalAlert,
			// Usamos Number() y aseguramos que si no hay nada, no mande 0 sino lo que el server espera
			stepAlert: Number(selectedStepAlert),
			intervention: Number(selectedIntervention),
			action: Number(selectedAction),
			status: Number(selectedStatus),
			comment: DOMPurify.sanitize(data.comment),
			user: authState.id
		};

		console.log("Enviando Payload:", formData); // Tira este log para que veas los IDs antes de que fallen

		try {
			const response = await saveIntervention('patients/alerts/save-generate-intervention', 'POST', undefined, formData);
			if (response) {
				toast.current?.show({ severity: 'success', summary: 'Éxito', detail: 'Intervención guardada' });
				setTimeout(() => { onClose(); setDisable(false); }, 1100);
			}
		} catch (error) {
			setDisable(false);
			// El error 400 que viste saldrá aquí
		}
	};
	// --- Búsqueda de pacientes (ORIGINAL) ---
	const debouncedSearch = useDebounce(async (event: any) => {
		const data = await fetchData('patients/search-patient-options', 'POST', undefined, { "pattern": event.query });
		if (data) {
			const sug = data.map(resp => ({
				code: resp.uuid,
				data: resp.full_name
			}));
			setDataSuggestions(sug);
		}
	}, 300);

	const onPatientSelect = (e: any) => {
		const item = e.value;
		setSelectedPatient(item.data);
		setSelectedPatientCode(item.code);

		if (item.code) {
			const getAlerts = async () => {
				// LLAMADA AL ENDPOINT QUE YA TIENES
				const resp = await alerts('patients/alerts/get-alerts-option-intervention', 'POST', undefined, { uuid: item.code });
				if (resp) {
					setRiskAgentOptions(resp.map(opt => ({
						label: opt.alert, // Lo que el usuario ve
						value: opt.code,  // ESTE DEBE SER EL UUID de known_issue_generate
						src: opt.source
					})));
				}
			};
			getAlerts();
		}
	};

	useEffect(() => {
		const fetchOptions = async () => {
			const response = await options('patients/alerts/get-options-intervention', 'GET');
			if (response) {
				setProcessStageOptions(response.processStage.map((o: any) => ({ label: o.display, value: o.id })));
				setInterveneOptions(response.intervene.map((o: any) => ({ label: o.display, value: o.id })));
				setActionFrameworkOptions(response.actionFramework.map((o: any) => ({ label: o.display, value: o.id })));
				setStatusOptions(response.status.map((o: any) => ({ label: o.display, value: o.id })));
			}
		};
		if (visible) fetchOptions();
	}, [visible, options]);

	const resetForm = () => {
		setSelectedPatient('');
		setSelectedPatientCode('');
		setSelectedAlert('');
		setSelectedStepAlert('');
		setSelectedIntervention('');
		setSelectedAction('');
		setSelectedStatus('');
		setAgentData([]);
		setRiskAgentOptions([]);
		reset();
	};

	useEffect(() => {
		if (visible) resetForm();
	}, [visible]);

return (
    <div className="wrapper__modal_alerts">
        <Dialog 
            header="Creador de intervenciones" 
            visible={visible} 
            style={{ width: '90vw', maxWidth: '990px' }} 
            onHide={onClose}
        >
            <Toast ref={toast} />
            <div className='body__content_modal intervention_content'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    
                    {/* FILA 1: PACIENTE Y ALERTA */}
                    <div className='row__content'>
                        <div className="p-field" style={{ width: '50%' }}>
                            <label className='title'>Paciente</label>
                            <AutoComplete
                                value={selectedPatient}
                                suggestions={dataSuggestions}
                                completeMethod={debouncedSearch}
                                field="data"
                                onSelect={onPatientSelect}
                                onChange={(e) => setSelectedPatient(e.value)}
                                placeholder="Buscar por nombre o episodio..."
                            />
                        </div>
                        <div className="p-field" style={{ width: '50%' }}>
                            <label className='title'>Alerta vinculada</label>
                            <Dropdown
                                value={selectedAlert}
                                options={riskAgentOptions}
                                placeholder="Seleccione la alerta"
                                onChange={e => {
                                    setSelectedAlert(e.value);
                                    const sel = riskAgentOptions.find(o => o.value === e.value);
                                    if (sel) agent('patients/alerts/get-agents-option-intervention', 'POST', undefined, { uuid: sel.value, source: sel.src })
                                        .then(r => r && setAgentData(r.map(d => d.medicationinfo)));
                                }}
                            />
                        </div>
                    </div>

                    {/* FILA 2: ETAPA DEL PROCESO */}
                    <div className='row__content'>
                        <div className="p-field" style={{ width: '100%' }}>
                            <label className='title'>Etapa del proceso</label>
                            <Dropdown 
                                value={selectedStepAlert} 
                                options={processStageOptions} 
                                onChange={e => setSelectedStepAlert(e.value)} 
                                placeholder="Seleccione la etapa"
                            />
                        </div>
                    </div>

                    {/* FILA 3: PERSONA A INTERVENIR Y MARCO DE ACCIÓN */}
                    <div className='row__content'>
                        <div className="p-field" style={{ width: '50%' }}>
                            <label className='title'>Persona a intervenir</label>
                            <Dropdown 
                                value={selectedIntervention} 
                                options={interveneOptions} 
                                onChange={e => setSelectedIntervention(e.value)} 
                                placeholder="¿A quién se interviene?"
                            />
                        </div>
                        <div className="p-field" style={{ width: '50%' }}>
                            <label className='title'>Marco de acción</label>
                            <Dropdown 
                                value={selectedAction} 
                                options={actionFrameworkOptions} 
                                onChange={e => setSelectedAction(e.value)} 
                                placeholder="Seleccione el marco"
                            />
                        </div>
                    </div>

                    {/* FILA 4: ESTADO */}
                    <div className='row__content'>
                        <div className="p-field" style={{ width: '100%' }}>
                            <label className='title'>Estado</label>
                            <Dropdown 
                                value={selectedStatus} 
                                options={statusOptions} 
                                onChange={e => setSelectedStatus(e.value)} 
                                placeholder="Estado de la intervención"
                            />
                        </div>
                    </div>

                    {/* FILA 5: COMENTARIO */}
                    <div className='row__content'>
                        <div className="p-field" style={{ width: '100%' }}>
                            <label className='title'>Comentario</label>
                            <InputTextarea 
                                {...register("comment", { required: true })} 
                                rows={4} 
                                placeholder="Escriba aquí las observaciones..."
                                autoResize
                            />
                        </div>
                    </div>

                    {/* BOTONES DE ACCIÓN */}
                    <div className="p-field content-buttons" style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                        <Button 
                            type="button" 
                            label="Cancelar" 
                            className="p-button-text p-button-secondary" 
                            onClick={onClose} 
                        />
                        <Button 
                            type="submit" 
                            label="Crear intervención" 
                            className="p-button-primary" 
                            loading={disable} 
                            icon="pi pi-check"
                        />
                    </div>
                </form>
            </div>
        </Dialog>
    </div>
);}

export default InterventionModal;