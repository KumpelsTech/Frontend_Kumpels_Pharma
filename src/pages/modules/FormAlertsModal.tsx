import React, { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { useForm, SubmitHandler } from 'react-hook-form';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import InterventionModal from './InterventionModal'; 

interface PropsComponent {
    visible: boolean;
    onClose: () => void;
}

interface IFormInputs {
    alertName: string;
    alertDescription: string;
    alertWarning: string;
    alertSummary: string;
    alertRiskAgent: string;
    alertType: string;
    alertRiskLevel: string;
    alertState: string;
    alertConclusion: string;
    alertIntervention: string;
}

const FormAlertsModal: React.FC<PropsComponent> = ({ visible, onClose }) => {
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

    const [interventionModalVisible, setInterventionModalVisible] = useState(false);

    const openInterventionModal = () => {
        setInterventionModalVisible(true);
    };

    const closeInterventionModal = () => {
        setInterventionModalVisible(false);
    };

    return (
        <div className="wrapper__modal_alerts">
            <Dialog header="Creador de alertas" visible={visible} style={{ width: '90vw', maxWidth: '990px' }} onHide={onClose}>
                <div className='body__content_modal'>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='row__content'>
                            <div className="p-field-only-read">
                                <label className='title' htmlFor="patient">Paciente</label>
                                <span>dsfsfsfsfsfsfsfsf</span>
                            </div>
                            <div className="p-field-only-read">
                                <label className='title' htmlFor="reportedBy">Reportada por</label>
                                <span>dsfsfsfsfsfsfsfsf</span>
                            </div>
                            <div className="p-field-only-read">
                                <label className='title' htmlFor="reportDate">Fecha de reporte</label>
                                <span>dsfsfsfsfsfsfsfsf</span>
                            </div>
                            <div className="p-field-only-read">
                                <label className='title' htmlFor="detectionDate">Fecha de detección</label>
                                <span>dsfsfsfsfsfsfsfsf</span>
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertWarning">Advertencia</label>
                                <InputTextarea id="alertWarning" {...register("alertWarning", { required: "La advertencia es obligatoria" })} className="textarea-vertical-only" />
                                {errors.alertWarning && <small className="p-error">{errors.alertWarning.message}</small>}
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertSummary">Resumen</label>
                                <InputTextarea id="alertSummary" {...register("alertSummary", { required: "El resumen es obligatorio" })} className="textarea-vertical-only" />
                                {errors.alertSummary && <small className="p-error">{errors.alertSummary.message}</small>}
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertRiskAgent">Agentes de riesgo</label>
                                <Dropdown id="alertRiskAgent" {...register("alertRiskAgent", { required: "El agente de riesgo es obligatorio" })} options={riskAgentOptions} />
                                {errors.alertRiskAgent && <small className="p-error">{errors.alertRiskAgent.message}</small>}
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertType">Tipo de alerta</label>
                                <Dropdown id="alertType" {...register("alertType", { required: "El tipo de alerta es obligatorio" })} options={alertTypeOptions} />
                                {errors.alertType && <small className="p-error">{errors.alertType.message}</small>}
                            </div>
                            <div className="p-field">
                                <label className='title' htmlFor="alertRiskLevel">Nivel de riesgo</label>
                                <Dropdown id="alertRiskLevel" {...register("alertRiskLevel", { required: "El nivel de riesgo es obligatorio" })} options={alertStateOptions} />
                                {errors.alertRiskLevel && <small className="p-error">{errors.alertRiskLevel.message}</small>}
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertState">Estado de la alerta</label>
                                <Dropdown id="alertState" {...register("alertState", { required: "El estado de la alerta es obligatorio" })} options={alertStateOptions} />
                                {errors.alertState && <small className="p-error">{errors.alertState.message}</small>}
                            </div>
                            <div className="p-field">
                                <label className='title' htmlFor="alertConclusion">Conclusión de la alerta</label>
                                <Dropdown id="alertConclusion" {...register("alertConclusion", { required: "La conclusión de la alerta es obligatoria" })} options={alertStateOptions} />
                                {errors.alertConclusion && <small className="p-error">{errors.alertConclusion.message}</small>}
                            </div>
                        </div>

                        <div className='row__content'>
                            <div className="p-field">
                                <label className='title' htmlFor="alertIntervention">Intervención asociada</label>
                                <InputText id="alertIntervention" {...register("alertIntervention", { required: "La intervención asociada es obligatoria" })} />
                                {errors.alertIntervention && <small className="p-error">{errors.alertIntervention.message}</small>}
                            </div>
                        </div>

                        <div className="p-field content-buttons">
                            <Button type="button" label="Cancelar" className="btn-cancel" onClick={onClose} />
                            <Button type="button" label="Crear intervención" className="btn-open" onClick={openInterventionModal} />
                            <Button type="submit" label="Crear" className="btn-create" />
                        </div>
                    </form>
                </div>
            </Dialog>

            <InterventionModal visible={interventionModalVisible} onClose={closeInterventionModal} />
        </div>
    );
};

export default FormAlertsModal;
