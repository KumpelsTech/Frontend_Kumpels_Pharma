import React from 'react';
import '../styles/css/stylesComponents/table.css';
import { DataGridCustomProps } from '../interfaces/componentsInterface';
import '../config/localeconfig'
import { locale } from 'primereact/api';
import { DataGrid } from '@mui/x-data-grid';

export const DataGridCustom: React.FC<DataGridCustomProps> = ({ data, page, pageSize, rowCount, onPageChange, onPageSizeChange }) => {
  const { columns, rows } = data;
  locale('es');

  return (
    <div style={{ width: '100%' }}>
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
