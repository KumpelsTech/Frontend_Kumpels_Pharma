// src/components/AccordionOptions.tsx
import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { AccordionOptionsProps } from '../interfaces/componentsInterface';

const AccordionOptions: React.FC<AccordionOptionsProps> = ({ title, content }) => {
  return (
    <div>
      <Accordion style={{ 'boxShadow': 'none', 'border': '1px solid #EDEDED', 'overflow': 'hidden' }}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel-content"
          id="panel-header"
        >
          <Typography>{title}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {content}
        </AccordionDetails>
      </Accordion>
    </div>
  );
};

export default AccordionOptions;

