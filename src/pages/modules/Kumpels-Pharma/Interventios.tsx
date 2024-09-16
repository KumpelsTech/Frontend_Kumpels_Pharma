import { useState, useEffect } from 'react';
import { useFetch } from "../../../hooks/UseFetch";
import { CodeBody } from '../../../interfaces/pharma/componentsInterface';
import { dataInterventions } from '../../../interfaces/pharma/alertsInterface';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';
import AccordionInformationIntereventions from './AccordionInformationIntervention';

const Intervention = () => {
	const { userId } = useUserContext();

	const [dataIntervention, setDataIntervention] = useState<dataInterventions[]>([]);

	const { fetchData, loading } = useFetch<CodeBody, dataInterventions[]>();

	useEffect(() => {
		const fetchAlertData = async () => {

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
		};
		fetchAlertData();
	}, [fetchData, userId]);

	return (
		<>
			{loading ? <p>Loading...</p> : (
				dataIntervention.map((alert, index) => (
					<AccordionInformationIntereventions
						key={index}
						alertData={alert}
					/>
				))
			)}
		</>
	);
}

export default Intervention;
