import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { AccordionOptionsProps } from '../../interfaces/pharma/componentsInterface';

/**
 * Componente de acordeón que muestra un título y contenido expandible.
 * 
 * @param {AccordionOptionsProps} props Propiedades del componente AccordionOptions.
 * @param {string} props.title Título del acordeón.
 * @param {JSX.Element} props.content Contenido del acordeón, como un componente JSX.
 * @returns {JSX.Element} Componente de acordeón con título y contenido.
 */
const AccordionOptions: React.FC<AccordionOptionsProps> = ({ title, content }: AccordionOptionsProps): JSX.Element => {
  return (
    <div>
      {/* Acordeón de Material-UI */}
      <Accordion style={{ 'boxShadow': 'none', 'border': '1px solid #EDEDED', 'overflow': 'hidden' }}>
        {/* Encabezado del acordeón */}
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}  // Icono de flecha para expandir/cerrar
          aria-controls="panel-content"
          id="panel-header"
        >
          {/* Título del acordeón */}
          <Typography>{title}</Typography>
        </AccordionSummary>
        {/* Detalles del acordeón */}
        <AccordionDetails>
          {/* Contenido del acordeón */}
          {content}
        </AccordionDetails>
      </Accordion>
    </div>
  );
};

export default AccordionOptions;
