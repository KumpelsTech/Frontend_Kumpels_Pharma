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
				<Tab label="Medicamentos" />
				<Tab label="Paraclínicos" />
				<Tab label="Alertas" />
				<Tab label="Intervenciones" />
				<Tab label="Historial" />
			</Tabs>
		</Box>
	);
}

export default Navigate;
