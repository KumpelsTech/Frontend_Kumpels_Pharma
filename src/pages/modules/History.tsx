
interface TimelineEvent {
	status?: string;
	date?: string;
	color?: string;
	description?: string;
}

const History = () => {
	const events: TimelineEvent[] = [
		{ status: 'Alerta resuelta', date: '10/01/2022 - 1:00', color: '#000C83', description: 'Se hace un seguimiento a la intervención anterior en el que se reporta una aceptación positiva. Con base en la evolución de la intervención, se sugiere hacer seguimiento.' }
		
	];

	return (
		<div className="wrapper__history">
			<div className="custom-timeline">
				{events.map((event, index) => (
					<div className="timeline-item" key={index}>
						<div className="timeline-marker" style={{ border: `1px solid ${event.color}`, display: 'flex', alignItems: 'center' }}>
							<div className="timeline-marker" style={{ margin: '0 auto', height: '50%', width: '50%', backgroundColor: event.color }}>
							</div>
						</div>
						<div className="timeline-content">
							<div className='timeline-content__header'>
								<h3>{event.status}</h3>
								<p>{event.date}</p>
							</div>
							<p>{event.description}</p>
						</div>
						{index !== events.length + 1 && <div className="timeline-line"></div>}
					</div>
				))}
			</div>
		</div>
	);
};

export default History;
