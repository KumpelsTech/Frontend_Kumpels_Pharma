import React, { useEffect, useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { useFetch } from '../../../hooks/UseFetch';
import { AlertDataFromIntervention } from '../../../interfaces/pharma/alertsInterface';
import MarkdownRender from '../../../components/pharma/MarkdownRenderer';


interface AlertModalProps {
	visible: boolean;
	onHide: () => void;
	alertId: string;
}

const AlertModalData: React.FC<AlertModalProps> = ({ visible, onHide, alertId }) => {
	const { fetchData, loading } = useFetch<{ uuid: string }, AlertDataFromIntervention>();
	const [currentIssue, setCurrentIssue] = useState<AlertDataFromIntervention | null>(null);
	const [agents, setAgents] = useState<any[]>([]); // Ajusta el tipo según lo que retornen tus funciones de agentes

	useEffect(() => {
		const fetchAlertData = async () => {
			try {
				const resp = await fetchData('patients/alerts/get-alert-intervention', 'POST', undefined, { uuid: alertId });
				if (resp) {
					setCurrentIssue(resp);

					setAgents(resp.agents);

				}
			} catch (error) {
				console.error('Error fetching alert data:', error);
			}
		};

		if (alertId) {
			fetchAlertData();
		}
	}, [fetchData, alertId]);

	return (
		<Dialog
			header="Detalle de la Alerta"
			visible={visible}
			style={{ width: '60vw' }}
			onHide={onHide}
			className="custom-dialog"
		>
			{loading ? (
				<div>Cargando...</div>
			) : currentIssue ? (
				<div className="wrapper_modal_alert">
					<div className="wrapper_modal_alert__header">
						<div>
							<div>
								<h3>UUID</h3>
								<p>{currentIssue.uuid}</p>
							</div>
							<div>
								<h3>Fecha de Identificación</h3>
								<p>{currentIssue.identified_date_time}</p>
							</div>
							<div>
								<h3>Autor</h3>
								<p>{currentIssue.author_type || currentIssue.user?.name_user}</p>
							</div>
						</div>
						<div>
							<div>
								<h3>Fecha de Creación</h3>
								<p>{currentIssue.created_at}</p>
							</div>
							<div>
								<h3>Estado de la Alerta</h3>
								<p>{currentIssue.DetectedIssueStatus?.DetectedIssueStatusI18ns[0]?.display}</p>
							</div>
							<div>
								<h3>Paciente</h3>
								<p>{currentIssue.patient?.name}</p>
							</div>
						</div>
					</div>
					{currentIssue.KnownIssue ? (
						<div className="markdown-bod">
							<MarkdownRender markdownContent={currentIssue.KnownIssue.detail} />
						</div>
					) : currentIssue.warning ? (
						<div className="markdown-bod">
							<MarkdownRender markdownContent={currentIssue.warning} />
						</div>
					) : null}
				</div>
			) : null}

			{/* Mostrar la sección de agentes */}
			{agents.length > 0 && (
				<div className="agents-section">
					<h3>Agentes Asociados</h3>
					<ul>
						{agents.map((agent, index) => (
							<li key={index}>{agent.medicationinfo}</li> // Ajusta según la estructura del agente que recibas
						))}
					</ul>
				</div>
			)}
		</Dialog>
	);
};

export default AlertModalData;
