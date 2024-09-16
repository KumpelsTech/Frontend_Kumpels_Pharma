import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import InterventionModal from './FormInterventionModal';
import AuthContext from '../../../hooks/auth/authContextProvider';
import { AutoComplete } from 'primereact/autocomplete';
import { useFetch } from '../../../hooks/useFetch';
import { critSearch, DataPatientEnc, listPageFilter } from '../../../interfaces/pharma/componentsInterface';
import { MedicationsUniquePrescription } from '../../../interfaces/pharma/medicationInterface';
import { AlertDataSave, AlertOptionsResponse } from '../../../interfaces/pharma/alertsInterface';
import { locale } from 'primereact/api';
import useDebounce from '../../../hooks/debounce';
import DOMPurify from 'dompurify';
import { MultiSelect } from 'primereact/multiselect';
import { Toast } from 'primereact/toast';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';

interface PropsComponent {
    visible: boolean;
    onClose: () => void;
    episode_id: string;
    onSave: () => void;
}

interface IFormInputs {
    alertPatient: string;
    alertName: string;
    alertDescription: string;
    alertWarning: string;
    alertRiskAgent: string[];
    alertType: string;
    alertRiskLevel: string;
    alertState: string;
}

const FormAlertsModal: React.FC<PropsComponent> = ({ visible, onClose, episode_id, onSave }) => {

    locale('es');

    const { authState } = useContext(AuthContext);

    const { userId } = useUserContext();

    const [selectedPatient, setSelectedPatient] = useState('');

    const [selectedPatientCode, setSelectedPatientCode] = useState('');

    const [suggAgent, setSuggAgent] = useState<{ 'label': string, 'value': string }[]>([]);

    const [alertTypeOptions, setAlertTypeOptions] = useState<{ label: string; value: string }[]>([]);

    const [alertRiskLevelOptions, setAlertRiskLevelOptions] = useState<{ label: string; value: string }[]>([]);

    const [alertStateOptions, setAlertStateOptions] = useState<{ label: string; value: string }[]>([]);

    const { fetchData: fetchAlertOptions, loading: _loadingAlertOptions } = useFetch<{}, AlertOptionsResponse>();

    const { fetchData: saveAlert, loading: SaveAlertOptions } = useFetch<AlertDataSave, {}>();

    const { register, handleSubmit, formState: { errors }, control, setError, reset: _rest } = useForm<IFormInputs>();

    const { fetchData, loading: _ } = useFetch<critSearch, DataPatientEnc[]>();

    const { fetchData: medicamentosFetch, loading: _loadingMed } = useFetch<listPageFilter, MedicationsUniquePrescription[]>();

    const [dataSuggestions, setdataSuggestions] = useState<{ 'id': string, 'data': string }[]>([]);

    const timeElapsed = Date.now();

    const today = new Date(timeElapsed);

    const [selectedRiskAgent, setSelectedRiskAgent] = useState<string[]>([]);

    const [selectedAlertType, setSelectedAlertType] = useState('');

    const [selectedRiskLevel, setSelectedRiskLevel] = useState('');

    const [selectedAlertState, setSelectedAlertState] = useState('');

    const toast = useRef<Toast>(null);

    const showSuccess = () => {
        if (toast.current) {
            toast.current.show({ severity: 'success', summary: 'Alerta creada', detail: 'Se ha guardado la información', life: 3000 });
        }
    }

    const [showToast, setShowToast] = useState(true);

    const [dis, setDis] = useState(false);

    const onSubmit: SubmitHandler<IFormInputs> = async (data) => {
        if (selectedRiskAgent.length < 1 || selectedRiskAgent.length > 3) {
            setError('alertRiskAgent', { type: 'manual', message: 'Debes seleccionar entre 1 y 3 agentes de riesgo.' });
            return;
        }

        const cleanedData = {
            alertWarning: DOMPurify.sanitize(data.alertWarning)
        };

        const dataStruct: AlertDataSave = {
            patient_id: selectedPatientCode,
            id_report: authState.id || '',
            date_report: today.toLocaleDateString(),
            adver: cleanedData.alertWarning,
            agents: selectedRiskAgent,
            type_alert: selectedAlertType,
            level_alert: selectedRiskLevel,
            status_alert: selectedAlertState
        };

        try {
            const response = await saveAlert('patients/alerts/save-generate-alert', 'POST', undefined, dataStruct);
            if (response) {
                showSuccess();
                setShowToast(true);
                setDis(true);
                setTimeout(() => { onClose(), onSave(); }, 500);



            }
        } catch (error) {
            console.error('Error fetching alert options:', error);
        }
    };

    useEffect(() => {

        const fetchOptions = async () => {
            try {
                const response = await fetchAlertOptions('patients/alerts/get-options-alerts', 'GET');
                if (response) {
                    const { type, risk, status } = response;

                    const typeOptions = type.map((item: any) => ({ label: item.display, value: item.id }));
                    const riskOptions = risk.map((item: any) => ({ label: item.display, value: item.id }));
                    const statusOptions = status.map((item: any) => ({ label: item.display, value: item.id }));

                    setAlertTypeOptions(typeOptions);
                    setAlertRiskLevelOptions(riskOptions);
                    setAlertStateOptions(statusOptions);
                }
            } catch (error) {
                console.error('Error fetching alert options:', error);
            }
        };

        fetchOptions();
    }, [fetchAlertOptions]);

    useEffect(() => {
        showSuccess();
        setShowToast(true);
        if (episode_id !== null && episode_id !== undefined && episode_id !== '') {
            const getPres = async () => {
                const resp = await medicamentosFetch('patients/medications/get-all-medication-option', 'POST', undefined, {
                    'page': 1,
                    'pageSize': 1000,
                    uuid: episode_id
                });
                if (resp) {
                    if (resp.length >= 1) {
                        const agents: { 'label': string, 'value': string }[] = [];

                        resp.map(pres => {
                            agents.push({ label: `${pres.name_format} - ${pres.medication_code}`, value: pres.medication_id });
                        });

                        setSuggAgent(agents);
                        if (userId) {
                            setSelectedPatientCode(userId);
                        }
                    }
                }
            };
            getPres();
        }

    }, []);

    const debouncedSearch = useDebounce(async (event: any) => {
        const data = await fetchData('patients/search-patient-options', 'POST', undefined, { "pattern": event.query });
        if (data) {
            if (data.length >= 1) {
                const sug: { 'code': string, 'id': string, 'data': string }[] = [];

                data.map(resp => {
                    sug.push({ 'code': resp.uuid, 'id': resp.episode, 'data': resp.full_name });
                });
                setdataSuggestions(sug);
            } else {
                setdataSuggestions([]);
            }
        } else {
            setdataSuggestions([]);
        }
    }, 300);

    const itemTemplate = (item: { id: string, data: string }) => {
        return (
            <div className="flex align-items-center">
                <div id={item.id}>{item.data}</div>
            </div>
        );
    };

    const [interventionModalVisible, setInterventionModalVisible] = useState(false);

    const onPatientSelect = (e: any) => {
        setSelectedPatient(e.value.data);
        setSelectedPatientCode(e.value.code);
        if (e.value.id) {
            const getPres = async () => {
                const resp = await medicamentosFetch('patients/medications/get-all-medication-option', 'POST', undefined, {
                    'page': 1,
                    'pageSize': 1000,
                    uuid: e.value.id
                });
                if (resp) {
                    if (resp.length >= 1) {
                        const agents: { 'label': string, 'value': string }[] = [];

                        resp.map(pres => {
                            agents.push({ label: `${pres.name_format} - ${pres.medication_code}`, value: pres.medication_id });
                        });

                        setSuggAgent(agents);
                    }
                }
            };
            getPres();
        }
    };

    const openInterventionModal = () => {
        setInterventionModalVisible(true);
    };

    const closeInterventionModal = () => {
        setInterventionModalVisible(false);
    };

    return (
        <div className="wrapper__modal_alerts">
            <Dialog className='wrapper__modal_alerts__dialog' header="Creador de alertas" visible={visible} style={{ width: '90vw', maxWidth: '990px' }} onHide={onClose}>
                <div className='body__content_modal'>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='row__content'>
                            {
                                (episode_id === undefined || episode_id === null || episode_id === '') ? <div className="p-field" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <label style={{ marginTop: '10px' }} className='title' htmlFor="alertPatient">Paciente</label>
                                    <AutoComplete id="alertPatient" className='autocomplete_patient' field="name" value={selectedPatient} suggestions={dataSuggestions}
                                        completeMethod={debouncedSearch} onChange={(e) => { setSelectedPatient(e.value), setdataSuggestions([]) }} itemTemplate={itemTemplate} onSelect={onPatientSelect} />

                                    {errors.alertPatient && <small className="p-error">{errors.alertPatient.message}</small>}
                                </div> : <></>
                            }

                            <div className="p-field-only-read">
                                <label className='title' htmlFor="reportedBy">Reportada por</label>
                                <span>{authState.name}</span>
                            </div>
                            <div className="p-field-only-read">
                                <label className='title' htmlFor="reportDate">Fecha de reporte</label>
                                <span>{today.toLocaleDateString()}</span>
                            </div>
                            <div className="p-field-only-read">
                                <label className='title' htmlFor="detectionDate">Fecha de detección</label>
                                <span>Generada por el sistema</span>
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertWarning">Advertencia</label>
                                <InputTextarea id="alertWarning" {...register("alertWarning", {
                                    required: "La advertencia es obligatoria",
                                    maxLength: { value: 250, message: 'El máximo permitido es de 250 caracteres' }
                                })} className="textarea-vertical-only" />
                                {errors.alertWarning && <small className="p-error">{errors.alertWarning.message}</small>}
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertRiskAgent">Agentes de riesgo</label>
                                <Controller
                                    name="alertRiskAgent"
                                    control={control}
                                    rules={{
                                        validate: value => value.length >= 1 && value.length <= 3 || 'Debes seleccionar entre 1 y 3 agentes de riesgo.'
                                    }}
                                    render={({ field }) => (
                                        <MultiSelect
                                            {...field}
                                            id="alertRiskAgent"
                                            value={selectedRiskAgent}
                                            onChange={(e) => {
                                                field.onChange(e.value);
                                                setSelectedRiskAgent(e.value);
                                            }}
                                            options={suggAgent}
                                            optionLabel="label"
                                            display="chip"
                                            placeholder="Selecciona agentes de riesgo"
                                            maxSelectedLabels={3}
                                        />
                                    )}
                                />
                                {errors.alertRiskAgent && <small className="p-error">{errors.alertRiskAgent.message}</small>}
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertType">Tipo de alerta</label>
                                <Dropdown id="alertType" value={selectedAlertType} {...register("alertType", { required: "El tipo de alerta es obligatorio" })} options={alertTypeOptions} onChange={(e) => setSelectedAlertType(e.value)} />
                                {errors.alertType && <small className="p-error">{errors.alertType.message}</small>}
                            </div>
                            <div className="p-field">
                                <label className='title' htmlFor="alertRiskLevel">Nivel de riesgo</label>
                                <Dropdown id="alertRiskLevel" value={selectedRiskLevel} {...register("alertRiskLevel", { required: "El nivel de riesgo es obligatorio" })} options={alertRiskLevelOptions} onChange={(e) => setSelectedRiskLevel(e.value)} />
                                {errors.alertRiskLevel && <small className="p-error">{errors.alertRiskLevel.message}</small>}
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertState">Estado de la alerta</label>
                                <Dropdown id="alertState" value={selectedAlertState} {...register("alertState", { required: "El estado de la alerta es obligatorio" })} options={alertStateOptions} onChange={(e) => setSelectedAlertState(e.value)} />
                                {errors.alertState && <small className="p-error">{errors.alertState.message}</small>}
                            </div>
                        </div>

                        <div className="p-field content-buttons">
                            <Button type="button" label="Cancelar" className="btn-cancel" onClick={onClose} disabled={SaveAlertOptions} />
                            {
                                (episode_id === undefined || episode_id === null || episode_id === '') ? <Button type="button" label="Crear intervención" className="btn-open" onClick={openInterventionModal} disabled={SaveAlertOptions} /> : <></>
                            }
                            <Button type="submit" label="Crear" className="btn-create" loading={SaveAlertOptions} disabled={dis} />
                        </div>
                    </form>
                </div>
                {
                    showToast && (
                        <Toast ref={toast} />
                    )
                }
            </Dialog>
            <InterventionModal visible={interventionModalVisible} onClose={closeInterventionModal} codeAlert='' />



        </div>
    );
};

export default FormAlertsModal;
