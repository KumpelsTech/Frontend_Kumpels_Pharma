import React from 'react';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import { NavigateProps } from '../interfaces/componentsInterface';


const Navigate: React.FC<NavigateProps> = ({ value, handleChange }) => {
	return (
		<Box
			sx={{
				flexGrow: 1,
				maxWidth: '100%',
				bgcolor: 'background.paper',
			}}
		>
			<Tabs
				value={value}
				onChange={handleChange}
				variant="scrollable"
				scrollButtons
				aria-label="visible arrows tabs example"
				sx={{
					[`& .${tabsClasses.scrollButtons}`]: {
						'&.Mui-disabled': { opacity: 0.3 },
					},
				}}
			>
				<Tab style={{ display: 'flex', flexDirection: 'row', gap: '10px' }} label="Medicamentos" icon={<i className="fa-solid fa-pills"></i>} />
				<Tab style={{ display: 'flex', flexDirection: 'row', gap: '10px' }} label="Paraclínicos" icon={<i className="fa-solid fa-heart-pulse"></i>} />
				<Tab style={{ display: 'flex', flexDirection: 'row', gap: '10px' }} label="Alertas" icon={<i className="fa-solid fa-triangle-exclamation"></i>} />
				<Tab style={{ display: 'flex', flexDirection: 'row', gap: '10px' }} label="Intervenciones" icon={<i className="fa-solid fa-file-medical"></i>} />
				<Tab style={{ display: 'flex', flexDirection: 'row', gap: '10px' }} label="Historial" icon={<i className="fa-solid fa-clock-rotate-left"></i>} />
			</Tabs>
		</Box>
	);
}

export default Navigate;
