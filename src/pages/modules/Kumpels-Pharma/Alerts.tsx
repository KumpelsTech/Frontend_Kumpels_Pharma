import { useState, useEffect } from 'react';
import AccordionInformation from './AccordionInformationAlerts';
import { useFetch } from "../../../hooks/useFetch";
import { CodeBody } from '../../../interfaces/pharma/componentsInterface';
import { AlertData, AlertDataGenerate, DataAlerts } from '../../../interfaces/pharma/alertsInterface';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';
import FormAlertsModal from './FormAlertsModal';

/**
 * Componente Alerts que contiene los datos específicos de alertas del paciente.
 * 
 * Este componente se encarga de mostrar dos tipos de alertas: las generadas por el sistema y las manuales.
 * Utiliza el contexto de usuario para obtener el uuid del usuario actual
 * patients/alerts/get-alerts para obtener los datos.
 * 
 * @component
 * @returns {JSX.Element} El componente Alerts.
 */
const Alerts = (): JSX.Element => {
	const { userId, episodeId } = useUserContext();
	const [alertData, setAlertData] = useState<AlertData[]>([]);
	const [alertDataGenerate, setAlertDataGenerate] = useState<AlertDataGenerate[]>([]);
	const { fetchData, loading } = useFetch<CodeBody, DataAlerts>();
	const [isVisible, setIsVisible] = useState(false);
	const [refresh, setRefresh] = useState(false);

	/**
	 * Hook de efecto que se ejecuta al montar el componente y cuando cambia userId.
	 * 
	 * Este efecto realiza una solicitud al endpoint para obtener los datos de alertas y actualiza los estados locales.
	 */
	useEffect(() => {
		const fetchAlertData = async () => {
			// Si sigue dando 400, prueba cambiar 'uuid' por 'patient_id'
			// En Alerts.tsx, dentro del fetchAlertData
			const resp = await fetchData('patients/alerts/get-alerts', 'POST', undefined, {
				uuid: userId // Asegúrate de que userId no sea undefined aquí
			} as any);
			if (resp && resp.knownIssue.length > 0) {
				const dataAlert: AlertData[] = resp.knownIssue.map(dat => ({
					alertCode: dat.uuid,
					alertType: dat.KnownIssue.KnownIssueCategory.code,
					details: dat.KnownIssue.detail,
					detectionDate: dat.created_at,
					patientName: dat.patient.name,
					reportDate: dat.identified_date_time,
					reportedBy: dat.author_type,
					severity: dat.KnownIssue.KnownIssueSeverity.KnownIssueSeverityI18ns[0].display,
					status: dat.DetectedIssueStatus.DetectedIssueStatusI18ns[0].display,
					agents: dat.agents,
					interventions: dat.interventions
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
					reportedBy: dat.user?.name_user || 'Detección Automática',
					detectionDate: dat.created_at,
					details: dat.warning,
					severity: dat.KnownIssueSeverity?.KnownIssueSeverityI18ns?.[0]?.display || 'Riesgo Clínico',
					status: dat.DetectedIssueStatus?.DetectedIssueStatusI18ns?.[0]?.display || 'Activo',
					agents: dat.agents,
					interventions: dat.interventions
				}));

				setAlertDataGenerate(dataAlertgenerate);
			} else {
				setAlertDataGenerate([]);
			}
		};
		fetchAlertData();
	}, [fetchData, userId, refresh]);

	/**
	 * Convierte un array de objetos en una cadena CSV.
	 * 
	 * @param {string[]} columns - Los nombres de las columnas.
	 * @param {Object[]} rows - Los datos de las filas.
	 * @returns {string} La cadena CSV generada.
	 */
	const convertToCSV = (columns: string[], rows: any[]): string => {
		const header = columns.join(";");
		const data = rows.map(row => columns.map(col => row[col]).join(",")).join("\n");
		return `${header}\n${data}`;
	};

	/**
	 * Genera y descarga un archivo CSV con los datos de las alertas.
	 */
	const downloadCSV = () => {
		const columns1 = ["alertCode", "alertType", "details", "detectionDate", "patientName", "reportDate", "reportedBy", "severity", "status"];
		const csvContent1 = convertToCSV(columns1, alertData);

		const columns2 = ["alertCode", "alertType", "reportDate", "patientName", "reportedBy", "detectionDate", "details", "severity", "status"];
		const csvContent2 = convertToCSV(columns2, alertDataGenerate);

		const csvContent = `Alertas generadas por el sistema\n${csvContent1}\n\nAlertas manuales\n${csvContent2}`;

		const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.setAttribute("href", url);
		link.setAttribute("download", "alerts_data.csv");
		link.style.visibility = "hidden";
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	const handleOpen = () => {
		setIsVisible(true);
	};

	// Función para cerrar el modal de alertas
	const handleClose = () => {
		setIsVisible(false);
	};

	const handleRefresh = () => {
		setRefresh(prev => !prev);
	};

	return (
		<div className='Wrapper__alert__content'>
			{
				episodeId !== null && episodeId !== undefined && episodeId !== '' ? <FormAlertsModal visible={isVisible} onClose={handleClose} episode_id={episodeId} onSave={handleRefresh} /> : <></>
			}

			<button onClick={handleOpen} type="button" className='btn__alert'>
				Crear alerta
			</button>
			<button className="filter-button-export-alerts" onClick={downloadCSV}>
				<i className="fa-solid fa-file-arrow-down"></i>
			</button>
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
			<span style={{ marginLeft: '30px' }}><b>Alertas</b></span>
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
			<br />
		</div>
	);
}

export default Alerts;
