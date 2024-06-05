import { GridColDef } from '@mui/x-data-grid';

import CustomTable from '../../components/CustomTable';

const columns: GridColDef[] = [
    { field: 'nameP', headerName: 'Nombre y presentación', type: 'string' },
    { field: 'code', headerName: 'Código', type: 'string' },
    { field: 'Potencia', headerName: 'Paciente', type: 'string' },
    { field: 'Cantidad', headerName: 'HC', type: 'string' },
];

const medicines = () => {

    return (
        <div className='table-container'>
            <CustomTable />
        </div>
    );
}

export default medicines;