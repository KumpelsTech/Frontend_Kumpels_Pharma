import React, { useState } from 'react';
import Distribuction from "../../../components/on_time/Distribution";
import Returns from '../../../components/on_time/Returns';

const GeneralStatus = () => {

	const [lines, setLines] = useState(5);

	// Creamos un array con la cantidad de líneas que quieres (por ejemplo, 5)
	const linesArray = Array.from({ length: lines });

	return (
		<div className='general__status__wrapper'>
			{
				linesArray.map((_, index) => (
					<div key={index} className="general__status__wrapper__line">
						<span><strong>Línea {index + 1}</strong></span>
						<div className='general__status__wrapper__line__components'>
						<Distribuction />
						<Returns />
						</div>
					
					</div>
				))
			}
		</div>
	);
};

export default GeneralStatus;
