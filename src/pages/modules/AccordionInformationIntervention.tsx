// AccordionInformation.tsx

import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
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

const AccordionInformationIntereventions: React.FC<AccordionInformationProps> = ({ alertData, columns1, rows1 }) => {
	return (
		<div className='wrapper_accordion'>
			<Accordion className='accordion'>
				<AccordionSummary
					expandIcon={<ArrowDropDownIcon />}
					aria-controls="panel2-content"
					id="panel2-header"
				>
					<div className='accordion__info'>
						<div>
							<span><b>{alertData.alertCode}</b></span>
						</div>
						<div>
							<span>{alertData.alertType}</span>
						</div>
					</div>
					<div className='info_date'>
						<span><b>Fecha de reporte:</b></span>
						<br />
						<span>{alertData.reportDate}</span>
					</div>
				</AccordionSummary>
				<AccordionDetails className='accordion__details'>
					<div className='accordion__details__header'>
						<div>
							<span><b>Etapa del proceso</b></span>
							<p>{alertData.patientName}</p>
						</div>
						<div>
							<span><b>Persona a intervenir</b></span>
							<p>{alertData.reportedBy}</p>
						</div>
						<div>
							<span><b>Marco de acción</b></span>
							<p>{alertData.reportDate}</p>
						</div>
						<div>
							<span><b>Estado de la intervención</b></span>
							<p>{alertData.detectionDate}</p>
						</div>
					</div>
					<br></br>
					<div className='accordion__details__body'>
						<div>
							<h3>Comentarios</h3>
							<p>{alertData.patientName}</p>
						</div>
					</div>
				</AccordionDetails>
			</Accordion>
		</div>
	);
}

export default AccordionInformationIntereventions;
