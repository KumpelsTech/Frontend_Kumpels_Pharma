import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react';
import { useFetch } from '../../../hooks/useFetch';
import { dataModalIntervention } from '../../../interfaces/pharma/alertsInterface';


interface AlertModalProps {
	visible: boolean;
	onHide: () => void;
	intereventionId: string;
}

export const InterventionModalData: React.FC<AlertModalProps> = ({ visible, onHide, intereventionId }) => {
	const { fetchData, loading } = useFetch<{ uuid: string }, dataModalIntervention[]>();
	const [interventionData, setInterventionData] = useState<dataModalIntervention | null>(null);

	useEffect(() => {
		const fetchAlertData = async () => {
			try {
				const resp = await fetchData('patients/alerts/get-intervention-from-alert', 'POST', undefined, { uuid: intereventionId });
				if (resp) {
					setInterventionData(resp[0]);
				}
			} catch (error) {
				console.error('Error fetching alert data:', error);
			}
		};

		if (intereventionId) {
			fetchAlertData();
		}
	}, [fetchData, intereventionId]);

	const renderInterventionDetails = () => {
		if (!interventionData) return <p>No se encontraron detalles de la intervención.</p>;

		return (
			<div className="intervention-details">
				<div className="intervention-field">
					<strong>Acción:</strong> {interventionData.action}
				</div>
				<div className="intervention-field">
					<strong>Código:</strong> {interventionData.code}
				</div>
				<div className="intervention-field">
					<strong>Fecha:</strong> {interventionData.date}
				</div>
				<div className="intervention-field">
					<strong>Fecha de detección:</strong> {interventionData.datedetected}
				</div>
				<div className="intervention-field">
					<strong>Intervención:</strong> {interventionData.intervene}
				</div>
				<div className="intervention-field">
					<strong>Estado:</strong> {interventionData.status}
				</div>
				<div className="intervention-field">
					<strong>Paso:</strong> {interventionData.step}
				</div>
				<div className="intervention-field">
					<strong>Comentario:</strong>
					<div className="comment-box">{interventionData.comment}</div>
				</div>
			</div>
		);
	};

	return (
		<Dialog
			header="Detalle de la intervención"
			visible={visible}
			style={{ width: '60vw' }}
			onHide={onHide}
			className="custom-dialog"
		>
			{loading ? <p>Cargando...</p> : renderInterventionDetails()}
		</Dialog>
	);
};
