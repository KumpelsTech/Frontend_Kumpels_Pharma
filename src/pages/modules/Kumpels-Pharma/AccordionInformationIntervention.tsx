// AccordionInformation.tsx

import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { dataInterventions } from '../../../interfaces/pharma/alertsInterface';
import { Tooltip, Zoom } from '@mui/material';
import AlertModalData from './AlertModalData';



interface AccordionInformationProps {
	alertData: dataInterventions;
}

const AccordionInformationIntereventions: React.FC<AccordionInformationProps> = ({ alertData }) => {

	const [modalVisible, setModalVisible] = useState(false);

	const openModal = () => {
		setModalVisible(true);
	};

	const closeModal = () => {
		setModalVisible(false);
	};

	return (
		<div className='wrapper_accordion'>
			<Accordion className='accordion'>
				<AccordionSummary
					expandIcon={<ArrowDropDownIcon />}
					aria-controls="panel2-content"
					id="panel2-header"
				>
					<div className='accordion__info' style={{ display: 'flex', alignItems: 'center' }}>
						<div>
							<Tooltip
								TransitionComponent={Zoom}
								title={`${alertData.uuid}`}
								placement="top"
							>
								<span><b>{alertData.uuid}</b></span>
							</Tooltip>
							<span><b>{alertData.uuid}</b></span>
						</div>
						<div>
							<span>{alertData.action}</span>
						</div>
					</div>
					<div className='info_date'>
						<span><b>Fecha de reporte:</b></span>
						<br />
						<span>{alertData.date_detected}</span>
					</div>
				</AccordionSummary>
				<AccordionDetails className='accordion__details'>
					<div className='accordion__details__header'>
						<div style={{ paddingLeft: '10px' }}>
							<div>
								<span><b>Etapa del proceso</b></span>
								<p>{alertData.step_process}</p>
							</div>
							<div>
								<span><b>Persona a intervenir</b></span>
								<p>{alertData.name_int}</p>
							</div>
							<div>
								<span><b>Marco de acción</b></span>
								<p>{alertData.action}</p>
							</div>
							<div>
								<span><b>Estado de la intervención</b></span>
								<p>{alertData.status}</p>
							</div>
						</div>
					</div>
					<br></br>
					<div className='accordion__details__body'>
						<div>
							<h3>Alerta asociada</h3>
							<p style={{ cursor: 'pointer' }} onClick={openModal}>
								{alertData.alert_id} - {alertData.display}
							</p>
						</div>
						<div>
							<h3>Comentarios</h3>
							<p>{alertData.comment}</p>
						</div>
					</div>
				</AccordionDetails>
			</Accordion>
			{
				alertData.alert_id ? <AlertModalData visible={modalVisible} onHide={closeModal} alertId={alertData.alert_id} /> : <></>
			}

		</div>
	);
}

export default AccordionInformationIntereventions;
