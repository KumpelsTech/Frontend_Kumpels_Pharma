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

    const { fetchData: fetchAlertOptions } = useFetch<{}, AlertOptionsResponse>();
    const { fetchData: saveAlert, loading: SaveAlertOptions } = useFetch<AlertDataSave, {}>();

    const { register, handleSubmit, formState: { errors }, control, setError, setValue } = useForm<IFormInputs>({
        defaultValues: {
            alertRiskAgent: []
        }
    });

    const { fetchData, loading: _ } = useFetch<critSearch, DataPatientEnc[]>();
    const { fetchData: medicamentosFetch } = useFetch<listPageFilter, MedicationsUniquePrescription[]>();

    const [dataSuggestions, setdataSuggestions] = useState<{ 'id': string, 'data': string, 'code': string }[]>([]);

    const today = new Date();
    const toast = useRef<Toast>(null);
    const [dis, setDis] = useState(false);

    const showSuccess = () => {
        if (toast.current) {
            toast.current.show({ severity: 'success', summary: 'Alerta creada', detail: 'Se ha guardado la información', life: 3000 });
        }
    };

    // 1. CARGA DE OPCIONES (TIPO, NIVEL, ESTADO)
    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const response = await fetchAlertOptions('patients/alerts/get-options-alerts', 'GET');
                if (response) {
                    const { type, risk, status } = response;
                    setAlertTypeOptions(type.map((item: any) => ({ label: item.display, value: item.id })));
                    setAlertRiskLevelOptions(risk.map((item: any) => ({ label: item.display, value: item.id })));
                    setAlertStateOptions(status.map((item: any) => ({ label: item.display, value: item.id })));
                }
            } catch (error) {
                console.error('Error fetching alert options:', error);
            }
        };
        fetchOptions();
    }, [fetchAlertOptions]);


    console.log("ID ACTUAL:", episode_id)
    // 2. CARGA DE MEDICAMENTOS (AGENTES DE RIESGO)
    // FormAlertsModal.tsx - useEffect de carga de medicamentos
    useEffect(() => {
        // 1. Definimos la prioridad: Primero el ID que viene por props, 
        // luego el episodio del contexto, y al final el usuario.
        const idValido = episode_id || episode_id || userId;

        // 2. SOLO si idValido es un STRING (no null ni undefined)
        if (visible && typeof idValido === 'string' && idValido.length > 0) {

            const getPres = async () => {
                try {
                    console.log("🚀 DISPARANDO FETCH CON ID:", idValido);

                    // 1. Recibimos la respuesta (aquí TS cree que es un array)
                    const resp = await medicamentosFetch(
                        'patients/medications/get-all-prescription',
                        'POST',
                        undefined,
                        {
                            'page': 1,
                            'pageSize': 1000,
                            'uuid': idValido
                        } as any
                    );

                    // 2. 🚀 EL TRUCO: Creamos una constante con tipo 'any' para saltarnos la restricción de TS
                    const data: any = resp;

                    // 3. Ahora usamos 'data' en lugar de 'resp'
                    if (data && data.prescriptionsWithMedication && Array.isArray(data.prescriptionsWithMedication)) {

                        const agents = data.prescriptionsWithMedication.map((item: any) => ({
                            // Usamos optional chaining (?.) por seguridad
                            label: `${item.medication?.name_format || 'Sin nombre'} - ${item.medication?.atc_code || 'S/C'}`,
                            value: item.prescription?.code_medication || item.prescription?.id
                        }));

                        console.log("✅ AGENTES MAPEADOS CON ÉXITO:", agents);
                        setSuggAgent(agents);

                    } else {
                        console.warn("⚠️ Estructura de respuesta no reconocida o vacía:", data);
                        setSuggAgent([]);
                    }
                } catch (err) {
                    console.error("❌ ERROR CRÍTICO EN LA PETICIÓN:", err);
                }
            };
            getPres();
        } else if (visible) {
            console.warn("Aún no tenemos el UUID, esperando al contexto...");
        }
    }, [visible, episode_id, episode_id, userId]); // Escuchamos todos los cambios

    const onSubmit: SubmitHandler<IFormInputs> = async (data) => {
        const formattedAgents = Array.isArray(data.alertRiskAgent)
            ? data.alertRiskAgent.map((a: any) => (typeof a === 'object' ? a.value : a))
            : [];

        // 🚀 FORMATEO MANUAL A MM/DD/YYYY
        const now = new Date();
        const mm = String(now.getMonth() + 1).padStart(2, '0'); // Los meses empiezan en 0
        const dd = String(now.getDate()).padStart(2, '0');
        const yyyy = now.getFullYear();
        const dateFormatted = `${mm}/${dd}/${yyyy}`;

        const dataStruct: AlertDataSave = {
            patient_id: selectedPatientCode || episode_id || userId || '',
            id_report: authState.id || '',
            date_report: dateFormatted, // <--- Enviando MM/DD/YYYY
            adver: DOMPurify.sanitize(data.alertWarning),
            agents: formattedAgents,
            type_alert: data.alertType,
            level_alert: data.alertRiskLevel,
            status_alert: data.alertState
        };

        console.log("📤 ENVIANDO CON FORMATO CORRECTO:", dateFormatted);

        try {
            const response = await saveAlert('patients/alerts/save-generate-alert', 'POST', undefined, dataStruct);
            if (response) {
                showSuccess();
                setDis(true);
                setTimeout(() => { onClose(); onSave(); }, 1500);
            }
        } catch (error) {
            console.error('Error saving alert:', error);
        }
    };

    const debouncedSearch = useDebounce(async (event: any) => {
        const data = await fetchData('patients/search-patient-options', 'POST', undefined, { "pattern": event.query });
        if (data && data.length >= 1) {
            const sug = data.map(resp => ({ 'code': resp.uuid, 'id': resp.episode, 'data': resp.full_name }));
            setdataSuggestions(sug);
        } else {
            setdataSuggestions([]);
        }
    }, 300);

    const onPatientSelect = (e: any) => {
        setSelectedPatient(e.value.data);
        setSelectedPatientCode(e.value.code);

        if (e.value.id) {
            const getPres = async () => {
                const resp = await medicamentosFetch('patients/medications/get-all-prescription', 'POST', undefined, {
                    'page': 1,
                    'pageSize': 1000,
                    uuid: e.value.id
                });
                if (resp && resp.length >= 1) {
                    setSuggAgent(resp.map(pres => ({
                        label: `${pres.name_format} - ${pres.medication_code}`,
                        value: pres.medication_id
                    })));
                }
            };
            getPres();
        }
    };

    const [interventionModalVisible, setInterventionModalVisible] = useState(false);

    return (
        <div className="wrapper__modal_alerts">
            <Toast ref={toast} />
            <Dialog className='wrapper__modal_alerts__dialog' header="Creador de alertas" visible={visible} style={{ width: '90vw', maxWidth: '990px' }} onHide={onClose}>
                <div className='body__content_modal'>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='row__content'>
                            {(!episode_id) ? (
                                <div className="p-field" style={{ display: 'flex', flexDirection: 'column' }}>
                                    <label className='title' htmlFor="alertPatient">Paciente</label>
                                    <AutoComplete
                                        id="alertPatient"
                                        className='autocomplete_patient'
                                        field="data"
                                        value={selectedPatient}
                                        suggestions={dataSuggestions}
                                        completeMethod={debouncedSearch}
                                        onChange={(e) => setSelectedPatient(e.value)}
                                        onSelect={onPatientSelect}
                                    />
                                    {errors.alertPatient && <small className="p-error">{errors.alertPatient.message}</small>}
                                </div>
                            ) : null}

                            <div className="p-field-only-read">
                                <label className='title'>Reportada por</label>
                                <span>{authState.name}</span>
                            </div>
                            <div className="p-field-only-read">
                                <label className='title'>Fecha de reporte</label>
                                <span>{today.toLocaleDateString()}</span>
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
                                <label className='title' htmlFor="alertRiskAgent">Agentes de riesgo (Medicamentos)</label>
                                <Controller
                                    name="alertRiskAgent"
                                    control={control}
                                    rules={{ required: "Debes seleccionar al menos un agente." }}
                                    render={({ field }) => (
                                        <MultiSelect
                                            {...field}
                                            id="alertRiskAgent"
                                            options={suggAgent}
                                            optionLabel="label"
                                            display="chip"
                                            placeholder="Selecciona medicamentos asociados"
                                            className={errors.alertRiskAgent ? 'p-invalid' : ''}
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
                                <Controller
                                    name="alertType"
                                    control={control}
                                    rules={{ required: "El tipo es obligatorio" }}
                                    render={({ field }) => (
                                        <Dropdown
                                            id="alertType"
                                            value={field.value}
                                            options={alertTypeOptions}
                                            onChange={(e) => field.onChange(e.value)}
                                            placeholder="Seleccione tipo"
                                            className={errors.alertType ? 'p-invalid' : ''}
                                        />
                                    )}
                                />
                                {errors.alertType && <small className="p-error">{errors.alertType.message}</small>}
                            </div>


                            <div className="p-field">
                                <label className='title' htmlFor="alertRiskLevel">Nivel de riesgo</label>
                                <Controller
                                    name="alertRiskLevel"
                                    control={control}
                                    rules={{ required: "El nivel es obligatorio" }}
                                    render={({ field }) => (
                                        <Dropdown
                                            id="alertRiskLevel"
                                            value={field.value}
                                            options={alertRiskLevelOptions}
                                            onChange={(e) => field.onChange(e.value)}
                                            placeholder="Seleccione nivel"
                                            className={errors.alertRiskLevel ? 'p-invalid' : ''}
                                        />
                                    )}
                                />
                                {errors.alertRiskLevel && <small className="p-error">{errors.alertRiskLevel.message}</small>}
                            </div>
                        </div>

                        <div className="p-field">
                            <label className='title' htmlFor="alertState">Estado de la alerta</label>
                            <Controller
                                name="alertState"
                                control={control}
                                rules={{ required: "El estado es obligatorio" }}
                                render={({ field }) => (
                                    <Dropdown
                                        id="alertState"
                                        value={field.value}
                                        options={alertStateOptions}
                                        onChange={(e) => field.onChange(e.value)}
                                        placeholder="Seleccione estado"
                                        className={errors.alertState ? 'p-invalid' : ''}
                                    />
                                )}
                            />
                            {errors.alertState && <small className="p-error">{errors.alertState.message}</small>}
                        </div>

                        <div className="p-field content-buttons">
                            <Button type="button" label="Cancelar" className="btn-cancel" onClick={onClose} />
                            {/* Si no hay episode_id, mostramos el botón para abrir el creador de intervenciones */}
                            {!episode_id && <Button type="button" label="Crear intervención" className="btn-open" onClick={() => setInterventionModalVisible(true)} />}
                            <Button type="submit" label="Crear" className="btn-create" loading={SaveAlertOptions} disabled={dis} />
                        </div>
                    </form>
                </div>
            </Dialog>
            <InterventionModal visible={interventionModalVisible} onClose={() => setInterventionModalVisible(false)} codeAlert='' />
        </div>
    );
};

export default FormAlertsModal;