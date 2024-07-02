import { useState, useEffect } from 'react';
import AccordionInformation from './AccordionInformationAlerts';
import { useFetch } from "../../hooks/useFetch";
import { CodeBody } from '../../interfaces/componentsInterface';
import { AlertData, DataAlerts } from '../../interfaces/alertsInterface';
import { useUserContext } from '../../hooks/contextProviderDetailsPatient';
import AccordionInformationIntereventions from './AccordionInformationIntervention';

const Intervention = () => {
	const { userId } = useUserContext();
	const [alertData, setAlertData] = useState<AlertData[]>([]);
	const { fetchData, loading } = useFetch<CodeBody, DataAlerts[]>();

	useEffect(() => {
		const fetchAlertData = async () => {
			const resp = await fetchData('patients/alerts/get-alerts', 'POST', undefined, { 'uuid': userId || '' });
			console.log(resp)
			if (resp && resp.length > 0) {
				const dataAlert: AlertData[] = resp.map(dat => ({
					alertCode: dat.uuid,
					alertType: dat.KnownIssue.KnownIssueCategory.code,
					details: dat.KnownIssue.detail,
					detectionDate: dat.created_at,
					patientName: dat.patient.name,
					reportDate: dat.identified_date_time,
					reportedBy: dat.author_type
				}));
				setAlertData(dataAlert);
			} else {
				setAlertData([]);
			}
		};
		fetchAlertData();
	}, [fetchData, userId]);

	const columns1 = ["Nombre", "Presentación", "Código", "Potencia", "Cantidad", "Dosis", 'Frecuencia', 'Vía'];
	const rows1 = [
		{ "Nombre": 'Vancomicina', "Presentación": 'Pol. Iny', "Código": '10060026', "Potencia": '500mg/ml', "Cantidad": '100ml', "Dosis": '2g', "Frecuencia": '12h', "Vía": 'Intra venosa' },
	];

	return (
		<>
			{loading ? <p>Loading...</p> : (
				alertData.map((alert, index) => (
					<AccordionInformationIntereventions
						key={index}
						alertData={alert}
						columns1={columns1}
						rows1={rows1}
					/>
				))
			)}
		</>
	);
}

export default Intervention;
