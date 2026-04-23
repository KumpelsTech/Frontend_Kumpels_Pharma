import { useState, useEffect, useCallback } from 'react';
import { Button } from 'primereact/button';
import { useFetch } from "../../../hooks/useFetch";
import { CodeBody } from '../../../interfaces/pharma/componentsInterface';
import { dataInterventions } from '../../../interfaces/pharma/alertsInterface';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';
import AccordionInformationIntereventions from './AccordionInformationIntervention';
import InterventionModal from './FormInterventionModal'; // Importamos tu modal original

const Intervention = () => {
    const { userId } = useUserContext();
    const [dataIntervention, setDataIntervention] = useState<dataInterventions[]>([]);
    const [interventionModalVisible, setInterventionModalVisible] = useState(false);

    const { fetchData, loading } = useFetch<CodeBody, dataInterventions[]>();

    const fetchAlertData = useCallback(async () => {
        const resp = await fetchData('patients/alerts/get-data-intervention', 'POST', undefined, { 'uuid': userId || '' });

        if (resp && resp.length > 0) {
            const dataInt: dataInterventions[] = resp.map(dat => ({
                comment: dat.comment,
                date_detected: dat.date_detected,
                step_process: dat.step_process,
                intervene: dat.intervene,
                action: dat.action,
                status: dat.status,
                uuid: dat.uuid,
                name_int: dat.name_int,
                alert_id: dat.alert_id,
                display: dat.display
            }));
            setDataIntervention(dataInt);
        } else {
            setDataIntervention([]);
        }
    }, [fetchData, userId]);

    useEffect(() => {
        fetchAlertData();
    }, [fetchAlertData]);

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>Intervenciones</h3>
                <Button 
                    label="Nueva Intervención" 
                    icon="pi pi-plus" 
                    className="p-button-success p-button-sm" 
                    onClick={() => setInterventionModalVisible(true)} 
                />
            </div>

            {loading ? <p>Loading...</p> : (
                dataIntervention.map((alert, index) => (
                    <AccordionInformationIntereventions
                        key={index}
                        alertData={alert}
                    />
                ))
            )}

            {/* Tu modal original con sus props originales */}
            <InterventionModal 
                visible={interventionModalVisible} 
                onClose={() => {
                    setInterventionModalVisible(false);
                    fetchAlertData(); // Recargamos la lista al cerrar
                }} 
                codeAlert='' 
            />
        </>
    );
}

export default Intervention;