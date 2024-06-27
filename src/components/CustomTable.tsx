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
import { TableProps } from '../interfaces/componentsInterface';
import Zoom from '@mui/material/Zoom';
const CustomTable: React.FC<TableProps> = ({ title, columns, rows, loading }) => {

  const renderCellContent = (rowIndex: number, column: any) => {
    if (loading) {
      return <Skeleton width="100%" height="1rem" />;
    }

    const value = rows[rowIndex][column.key];
    const date = rows[rowIndex][`${column.key}_date`];
    let icon = null;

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
        <Table sx={{ minWidth: 650 }} size="small">
          <TableHead>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell key={index}>{column.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map((column, colIndex) => (
                  <TableCell key={colIndex}>
                    {renderCellContent(rowIndex, column)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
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
