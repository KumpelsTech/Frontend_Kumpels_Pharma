import { useEffect, useState } from "react";
import { dataInterventions } from "../../interfaces/alertsInterface";
import { CodeBody } from "../../interfaces/componentsInterface";
import { useFetch } from "../../hooks/useFetch";
import { useUserContext } from "../../hooks/contextProviderDetailsPatient";

interface TimelineEvent {
	status?: string;
	date?: string;
	color?: string;
	description?: string;
}

const History = () => {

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
					name_int: dat.name_int
				}));
				setDataIntervention(dataInt);
			} else {
				setDataIntervention([]);
			}
		};
		fetchAlertData();
	}, [fetchData, userId]);
	const events: TimelineEvent[] = [
		{ status: 'Alerta resuelta', date: '10/01/2022 - 1:00', color: '#000C83', description: 'Se hace un seguimiento a la intervención anterior en el que se reporta una aceptación positiva. Con base en la evolución de la intervención, se sugiere hacer seguimiento.' }
		
	];

	return (
		<div className="wrapper__history">
			<div className="custom-timeline">
				{dataIntervention.map((event, index) => (
					<div className="timeline-item" key={index}>
						<div className="timeline-marker" style={{ border: `1px solid #000C83`, display: 'flex', alignItems: 'center' }}>
							<div className="timeline-marker" style={{ margin: '0 auto', height: '50%', width: '50%', backgroundColor: '#000C83' }}>
							</div>
						</div>
						<div className="timeline-content">
							<div className='timeline-content__header'>
								<h3>{event.action}</h3>
								<p>{event.date_detected}</p>
							</div>
							<p>{event.comment}</p>
						</div>
						{index !== events.length + 1 && <div className="timeline-line"></div>}
					</div>
				))}
			</div>
		</div>
	);
};

export default History;
