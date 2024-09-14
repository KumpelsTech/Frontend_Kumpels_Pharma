import React from 'react';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import { NavigateProps } from '../interfaces/pharma/componentsInterface';

/**
 * Componente de navegación por pestañas.
 * 
 * @param {NavigateProps} props Propiedades del componente Navigate.
 * @param {number} props.value Valor de la pestaña seleccionada.
 * @param {(event: React.ChangeEvent<{}>, newValue: number) => void} props.handleChange Función para cambiar la pestaña seleccionada.
 * @returns {JSX.Element} Componente de navegación por pestañas.
 */
const Navigate: React.FC<NavigateProps> = ({ value, handleChange }: NavigateProps): JSX.Element => {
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
				{/* Pestañas individuales */}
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
