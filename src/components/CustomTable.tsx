import * as React from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

function createData(
  name: string,
  presentation: string,
  code: string,
  potency: number,
  quantity: number,
  doseFrequency: string,
  via: string,
  date: string,
  alerts: string[]
) {
  return {
    name,
    presentation,
    code,
    potency,
    quantity,
    doseFrequency,
    via,
    date,
    alerts,
    history: [
      {
        date: '2020-01-05',
        customerId: '11091700',
        amount: 3,
      },
      {
        date: '2020-01-02',
        customerId: 'Anonymous',
        amount: 1,
      },
    ],
  };
}

function Row(props: { row: ReturnType<typeof createData> }) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          {row.name}
        </TableCell>
        <TableCell align="right">{row.presentation}</TableCell>
        <TableCell align="right">{row.code}</TableCell>
        <TableCell align="right">{row.potency}</TableCell>
        <TableCell align="right">{row.quantity}</TableCell>
        <TableCell align="right">{row.doseFrequency}</TableCell>
        <TableCell align="right">{row.via}</TableCell>
        <TableCell align="right">{row.date}</TableCell>
        <TableCell align="right">{row.alerts.join(', ')}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={10}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                History
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <IconButton
                        aria-label="expand row"
                        size="small"
                        onClick={() => setOpen(!open)}
                      >
                        {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                      </IconButton>
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {row.name}
                    </TableCell>
                    <TableCell align="right">{row.presentation}</TableCell>
                    <TableCell align="right">{row.code}</TableCell>
                    <TableCell align="right">{row.potency}</TableCell>
                    <TableCell align="right">{row.quantity}</TableCell>
                    <TableCell align="right">{row.doseFrequency}</TableCell>
                    <TableCell align="right">{row.via}</TableCell>
                    <TableCell align="right">{row.date}</TableCell>
                    <TableCell align="right">{row.alerts.join(', ')}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableCell>
                    <IconButton
                      aria-label="expand row"
                      size="small"
                      onClick={() => setOpen(!open)}
                    >
                      {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </IconButton>
                  </TableCell>
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>
                  <TableCell align="right">{row.presentation}</TableCell>
                  <TableCell align="right">{row.code}</TableCell>
                  <TableCell align="right">{row.potency}</TableCell>
                  <TableCell align="right">{row.quantity}</TableCell>
                  <TableCell align="right">{row.doseFrequency}</TableCell>
                  <TableCell align="right">{row.via}</TableCell>
                  <TableCell align="right">{row.date}</TableCell>
                  <TableCell align="right">{row.alerts.join(', ')}</TableCell>
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}

const rows = [
  createData('Medicamento A', 'Presentación A', '123ABC', 10, 100, 'Cada 8 horas', 'Oral', '2024-06-03', ['Alerta 1', 'Alerta 2']),
  createData('Medicamento B', 'Presentación B', '456DEF', 20, 50, 'Cada 12 horas', 'Intravenosa', '2024-06-03', ['Alerta 3']),
  // Agrega más datos según sea necesario
];

export default function CustomTable() {
  return (
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Nombre</TableCell>
            <TableCell>Presentación</TableCell>
            <TableCell>Código</TableCell>
            <TableCell>Potencia</TableCell>
            <TableCell>Cantidad</TableCell>
            <TableCell>Dosis/Frecuencia</TableCell>
            <TableCell>Vía</TableCell>
            <TableCell>Fecha</TableCell>
            <TableCell>Alertas</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <Row key={row.name} row={row} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
