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

const NavigateOnTime: React.FC<NavigateProps> = ({ value, handleChange }: NavigateProps): JSX.Element => {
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
				<Tab style={{ display: 'flex', flexDirection: 'row', gap: '10px' }} label="Dispensación" icon={<i className="fa-solid fa-file-invoice"></i>} />
				<Tab style={{ display: 'flex', flexDirection: 'row', gap: '10px' }} label="Entrega" icon={<i className="fa-solid fa-cart-shopping"></i>} />
				<Tab style={{ display: 'flex', flexDirection: 'row', gap: '10px' }} label="Devoluciones" icon={<i className="fa-solid fa-rotate-left"></i>} />
			</Tabs>
		</Box>
	);
}

export default NavigateOnTime;
