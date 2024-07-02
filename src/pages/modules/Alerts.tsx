import { useState, useEffect } from 'react';
import AccordionInformation from './AccordionInformationAlerts';
import { useFetch } from "../../hooks/useFetch";
import { CodeBody } from '../../interfaces/componentsInterface';
import { AlertData, AlertDataGenerate, DataAlerts } from '../../interfaces/alertsInterface';
import { useUserContext } from '../../hooks/contextProviderDetailsPatient';

const Alerts = () => {
	const { userId } = useUserContext();
	const [alertData, setAlertData] = useState<AlertData[]>([]);
	const [alertDataGenerate, setAlertDataGenerate] = useState<AlertDataGenerate[]>([]);
	const { fetchData, loading } = useFetch<CodeBody, DataAlerts>();


	useEffect(() => {
		const fetchAlertData = async () => {
			const resp = await fetchData('patients/alerts/get-alerts', 'POST', undefined, { 'uuid': userId || '' });

			if (resp && resp.knownIssue.length > 0) {
				const dataAlert: AlertData[] = resp.knownIssue.map(dat => ({
					alertCode: dat.uuid,
					alertType: dat.KnownIssue.KnownIssueCategory.code,
					details: dat.KnownIssue.detail,
					detectionDate: dat.created_at,
					patientName: dat.patient.name,
					reportDate: dat.identified_date_time,
					reportedBy: dat.author_type,
					severity: dat.KnownIssue.KnownIssueSeverity.code,
					status: dat.DetectedIssueStatus.code,
					agents: dat.agents
				}));

				setAlertData(dataAlert);
			} else {
				setAlertData([]);
			}

			if (resp && resp.knownIssueGenerate.length > 0) {

				const dataAlertgenerate: AlertDataGenerate[] = resp.knownIssueGenerate.map(dat => ({
					alertCode: dat.uuid,
					alertType: dat.KnownIssueCategory.code,
					reportDate: dat.identified_date_time,
					patientName: dat.patient.name,
					reportedBy: dat.user.name_user,
					detectionDate: dat.created_at,
					details: dat.warning,
					severity: dat.KnownIssueSeverity.code,
					status: dat.DetectedIssueStatus.code,
					agents: dat.agents
				}));

				setAlertDataGenerate(dataAlertgenerate);

			} else {
				setAlertDataGenerate([]);
			}

		};
		fetchAlertData();
	}, [fetchData, userId]);

	return (
		<>
			<span><b>Alertas generadas por el sistema</b></span>
			<br />
			<br />
			{loading ? <p>Loading...</p> : (
				alertData.map((alert, index) => (
					<AccordionInformation
						key={index}
						alertData={alert}
						isGenerate={false}
					/>
				))
			)}
			<br />
			<span><b>Alertas manuales</b></span>
			<br />
			<br />
			{loading ? <p>Loading...</p> : (
				alertDataGenerate.map((alert, index) => (
					<AccordionInformation
						key={index}
						alertData={alert}
						isGenerate={true}
					/>
				))
			)}
		</>
	);
}

export default Alerts;
