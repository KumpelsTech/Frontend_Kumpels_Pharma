import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { AlertData } from '../../../interfaces/pharma/alertsInterface';
import MarkdownRender from '../../../components/pharma/MarkdownRenderer';
import InterventionModal from './FormInterventionModal';
import { Tooltip, Zoom } from '@mui/material';
import { InterventionModalData } from './InterventionModalData';

interface AccordionInformationProps {
	alertData: AlertData;
	isGenerate: boolean;
}

const AccordionInformation: React.FC<AccordionInformationProps> = ({ alertData, isGenerate }) => {
	const [interventionModalVisible, setInterventionModalVisible] = useState(false);
	const [modalVisible, setModalVisible] = useState(false);
	const [selectedCode, setSelectedCode] = useState<string | null>(null);

	const openInterventionModal = () => {
		setInterventionModalVisible(true);
	};

	const closeInterventionModal = () => {
		setInterventionModalVisible(false);
	};

	const openModal = (code: string) => {
		setSelectedCode(code);
		setModalVisible(true);
	};

	const closeModal = () => {
		setModalVisible(false);
		setSelectedCode(null);
	};

	const renderCodeColumn = (rowData: any) => {
		return (
			<p style={{ cursor: 'pointer', color: '#333' }} onClick={() => openModal(rowData.code)}>
				{rowData.code}
			</p>
		);
	};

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
							<Tooltip
								TransitionComponent={Zoom}
								title={`${alertData.alertCode}`}
								placement="top"
							>
								<span><b>{alertData.alertCode}</b></span>
							</Tooltip>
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
						<span className='title'><b>Datos de detección</b></span>
						<div>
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
						</div>
						<span className='title'><b>Datos de alerta</b></span>
						<div>
							<div>
								<span><b>Fecha de detección</b></span>
								<p>{alertData.detectionDate}</p>
							</div>
							<div>
								<span><b>Riesgo</b></span>
								<p>{alertData.severity}</p>
							</div>
							<div>
								<span><b>Estado</b></span>
								<p>{alertData.status}</p>
							</div>
						</div>
						<span className='title'><b>Información adicional</b></span>
					</div>
					<div>
						{
							isGenerate ? (
								<>
									<br />
									<div style={{ width: '100%', borderRadius: '10px', border: '1px solid #ddd', padding: '10px' }}>
										<span><b>Advertencias</b></span>
										<p>{alertData.details}</p>
									</div>
								</>
							) : (
								<div style={{ width: '100%', border: '1px solid #ddd', padding: '10p' }}>
									<MarkdownRender markdownContent={alertData.details} />
								</div>
							)
						}
					</div>
					<br />
					<span className='title'><b>Agentes de riesgo</b></span>
					<br />
					<div>
						<DataTable value={alertData.agents} style={{ border: '1px solid #DFE0EF', borderRadius: '10px', overflow: 'hidden' }}>
							<Column field="medicationinfo" header="Información del Medicamento" />
						</DataTable>
					</div>
					<br />
					<span className='title'><b>Intervenciones asociadas</b></span>
					<br />
					<div>
						<DataTable value={alertData.interventions} style={{ border: '1px solid #DFE0EF', borderRadius: '10px', overflow: 'hidden' }}>
							<Column field="code" header="Código de la intervención" body={renderCodeColumn} />
							<Column field="status" header="Estado" />
							<Column field="action" header="Marco de acción" />
							<Column field="date" header="Fecha de creación" />
						</DataTable>
					</div>
					<div className="p-field content-buttons">
						<Button type="button" label="Crear intervención" className="btn-open" onClick={openInterventionModal} />
					</div>
				</AccordionDetails>
				<InterventionModal visible={interventionModalVisible} onClose={closeInterventionModal} codeAlert={alertData.alertCode} />
				{/* Aquí iría tu modal personalizado */}
				{modalVisible && (
					selectedCode ? <InterventionModalData visible={modalVisible} onHide={closeModal} intereventionId={selectedCode} /> : <></>

				)}
			</Accordion>
		</div>
	);
}

export default AccordionInformation;
