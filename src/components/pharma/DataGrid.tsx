import React from 'react';
import '../styles/css/stylesComponents/table.css';
import { DataGridCustomProps } from '../../interfaces/pharma/componentsInterface';
import '../config/localeconfig';
import { locale } from 'primereact/api';
import { DataGrid } from '@mui/x-data-grid';

/**
 * Componente personalizado de DataGrid para mostrar datos tabulares paginados.
 * 
 * @param {DataGridCustomProps} props Propiedades del componente DataGridCustom.
 * @param {DataGridCustomProps['data']} props.data Objeto que contiene las columnas y filas de datos a mostrar.
 * @param {number} props.page Número de página actual del DataGrid.
 * @param {number} props.pageSize Tamaño de página actual del DataGrid.
 * @param {number} props.rowCount Número total de filas en los datos.
 * @param {(newPage: number) => void} props.onPageChange Función para manejar cambios de página.
 * @param {(newPageSize: number) => void} props.onPageSizeChange Función para manejar cambios de tamaño de página.
 * @returns {JSX.Element} Componente de DataGrid personalizado.
 */
export const DataGridCustom: React.FC<DataGridCustomProps> = ({
  data,
  page,
  pageSize,
  rowCount,
  onPageChange,
  onPageSizeChange
}: DataGridCustomProps): JSX.Element => {
  const { columns, rows } = data;

  // Configura el locale de PrimeReact a español
  locale('es');

  return (
    <div style={{ width: '100%' }}>
      {/* Componente DataGrid de MUI */}
      <DataGrid
        rows={rows}
        columns={columns}
        autoHeight
        rowCount={rowCount}
        paginationMode="server"
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={(newModel) => {
          onPageChange(newModel.page);
          onPageSizeChange(newModel.pageSize);
        }}
        pageSizeOptions={[5, 10, 20]}
      />
    </div>
  );
};
