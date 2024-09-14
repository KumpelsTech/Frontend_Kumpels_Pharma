import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { Skeleton } from 'primereact/skeleton';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import Tooltip from '@mui/material/Tooltip';
import Zoom from '@mui/material/Zoom';
import { TableProps } from '../../interfaces/pharma/componentsInterface';

/**
 * Componente personalizado de tabla para mostrar datos tabulares.
 * 
 * @param {TableProps} props Propiedades del componente CustomTable.
 * @param {string} props.title Título de la tabla.
 * @param {Array<{ label: string, key: string }>} props.columns Columnas de la tabla.
 * @param {Array<Object>} props.rows Filas de datos de la tabla.
 * @param {boolean} props.loading Indicador de carga de datos.
 * @returns {JSX.Element} Componente de tabla personalizado.
 */
const CustomTable: React.FC<TableProps> = ({ title, columns, rows, loading }: TableProps): JSX.Element => {

  /**
   * Renderiza el contenido de la celda de acuerdo a la columna y fila especificadas.
   * 
   * @param {number} rowIndex Índice de la fila.
   * @param {Object} column Objeto de columna que define la configuración de la columna.
   * @returns {JSX.Element} Contenido renderizado de la celda.
   */
  const renderCellContent = (rowIndex: number, column: any): JSX.Element => {
    if (loading) {
      return <Skeleton width="100%" height="1rem" />;
    }

    const value = rows[rowIndex][column.key];
    const date = rows[rowIndex][`${column.key}_date`];
    let icon = null;

    // Verifica si hay un icono de flecha hacia arriba o hacia abajo según los valores de las filas consecutivas
    if (rows.length > 1 && column.key === "currentWeight") {
      const postValue = rows[rowIndex + 1]?.[column.key];
      if (postValue !== undefined) {
        if (value > postValue) {
          icon = <ArrowUpwardIcon style={{ color: 'green' }} />;
        } else if (value < postValue) {
          icon = <ArrowDownwardIcon style={{ color: 'red' }} />;
        }
      }
    }

    return (
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {/* Tooltip que muestra la fecha o "Sin fecha" */}
        <Tooltip
          TransitionComponent={Zoom}
          title={`${date || 'Sin fecha'}`}
          placement="top"
        >
          <p>
            {value}
          </p>
        </Tooltip>
        {icon}
      </div>
    );
  };

  return (
    <div className='wrapper__paraclinical__first_section'>
      <h4>{title}</h4>
      <div className='wrapper__table'>
        {/* Tabla de Material-UI */}
        <Table sx={{ minWidth: 650 }} size="small">
          <TableHead>
            <TableRow>
              {/* Encabezados de columna */}
              {columns.map((column, index) => (
                <TableCell key={index}>{column.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {/* Filas de datos */}
            {rows.map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map((column, colIndex) => (
                  <TableCell key={colIndex}>
                    {/* Contenido de la celda */}
                    {renderCellContent(rowIndex, column)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {/* Filas de esqueleto durante la carga */}
            {loading && Array.from({ length: 5 }).map((_, rowIndex) => (
              <TableRow key={`skeleton-${rowIndex}`}>
                {columns.map((_, colIndex) => (
                  <TableCell key={colIndex} align={colIndex > 0 ? "right" : "left"}>
                    <Skeleton width="100%" height="1rem" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CustomTable;
