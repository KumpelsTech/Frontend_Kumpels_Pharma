// AccordionInformation.tsx

import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import MarkdownRender from '../../components/MarkdownRenderer'; 
import { AlertData } from '../../interfaces/alertsInterface';

interface AccordionInformationProps {
	alertData: AlertData;
	columns1: string[];
	rows1: {
		Nombre: string;
		Presentación: string;
		Código: string;
		Potencia: string;
		Cantidad: string;
		Dosis: string;
		Frecuencia: string;
		Vía: string;
	}[];
}

const AccordionInformation: React.FC<AccordionInformationProps> = ({ alertData, columns1, rows1 }) => {
	return (
		<div>
			<Accordion style={{ boxShadow: 'none', border: '1px solid #ddd' }}>
				<AccordionSummary
					expandIcon={<ArrowDropDownIcon />}
					aria-controls="panel2-content"
					id="panel2-header"
				>
					<div style={{ flex: '1', display: 'flex' }}>
						<div style={{ padding: '5px 30px 5px 5px', borderRight: '1px solid #ddd' }}>
							<span><b>{alertData.alertCode}</b></span>
						</div>
						<div style={{ padding: '5px 30px 5px 5px', marginLeft: '30px' }}>
							<span>{alertData.alertType}</span>
						</div>
					</div>
					<div style={{ padding: '5px 30px 5px 5px', marginLeft: '30px', textAlign: 'end' }}>
						<span>Fecha de reporte: {alertData.reportDate}</span>
					</div>
				</AccordionSummary>
				<AccordionDetails style={{ padding: '50px' }}>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div>
							<span><b>Paciente</b></span>
							<p>{alertData.patientName}</p>
						</div>
						<div>
							<span><b>Reportada por</b></span>
							<p>{alertData.reportedBy}</p>
						</div>
						<div>
							<span><b>Fecha de reporte</b></span>
							<p>{alertData.reportDate}</p>
						</div>
						<div>
							<span><b>Fecha de detección</b></span>
							<p>{alertData.detectionDate}</p>
						</div>
					</div>
					<br />
					{/* Render el componente MarkdownRender dentro de AccordionDetails */}
					<MarkdownRender markdownContent={alertData.details} />
					<div>
						{/* Render CustomTable */}
						{/* <CustomTable title="Agentes de riesgo" columns={columns1} rows={rows1} /> */}
					</div>
				</AccordionDetails>
			</Accordion>
		</div>
	);
}

export default AccordionInformation;
