import { useEffect, useState, useMemo, useContext } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { useFetch } from '../../hooks/useFetch';
import Button from '@mui/material/Button';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import '../../styles/css/listUsers.css';
import { patient, patientsData, patientsList, tableListPatient } from '../../interfaces/patientsInterface';
import '../../config/localeconfig';
import { locale } from 'primereact/api';
import { AssignPatients } from './AssignPatients';
import { Skeleton } from 'primereact/skeleton';
import AuthContext from '../../hooks/auth/authContextProvider';
import { AutoAssignPatients } from './AutoAssignPatient';

const ListUsers = () => {
  locale('es');

  const { authState } = useContext(AuthContext);
  const { fetchData, loading } = useFetch<patientsList, patientsData>();
  const [rows, setRows] = useState<tableListPatient[]>([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [rowCount, setRowCount] = useState(0);



  useEffect(() => {

    const fetchPatientsData = async () => {
      const resp = await fetchData('patients/get-patients', 'POST', undefined, { page: page + 1, pageSize });
      if (resp) {
        const fetchedRows: tableListPatient[] = resp.patients.map((rowData: patient) => ({
          code: rowData.code,
          isActive: rowData.isActive,
          identification: rowData.t_identification + ' ' + rowData.identification,
          names: rowData.name,
          hc: rowData.hc || 'No asignado',
          epi: rowData.episode || 'No asignado',
          bed: rowData.bed || 'No asignado',
          gen: rowData.sex,
          age: parseInt(rowData.age),
          dateIng: rowData.date_of_entry,
          dateEg: rowData.discharge_date || 'Usuario activo',
          alerts: rowData.alerts || 0,
        }));
        setRows(fetchedRows);
        setRowCount(resp.totalPatients);
      }
    };

    fetchPatientsData();
  }, [page, pageSize]);

  const data = useMemo(() => rows, [rows]);

  const onPageChange = (event: any) => {
    setPage(event.page);
    setPageSize(event.rows);
  };

  const renderSkeleton = () => (
    <Skeleton width="100%" height="20px" />
  );

  return (
    <div className='list-users-container'>
      <div className='table-container'>
        <div className="card">
          <DataTable value={data} removableSort tableStyle={{ minWidth: '50rem', border: '1px solid #f5f5f5', fontSize: '.8rem' }} size='small'>
            <Column field="status" header="Estado" body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : (
                <span style={{
                  borderRadius: '50%',
                  backgroundColor: rowData.isActive ? '#90a955' : '#f28482',
                  height: '15px',
                  width: '15px',
                  display: 'inline-block',
                }}></span>
              )
            )} style={{ width: '4%', textAlign: 'center' }} headerStyle={{ backgroundColor: '#f5f5f5', color: '#333', fontWeight: 'bold' }} />
            <Column field="identification" header="Identificación" filter filterPlaceholder="Search by id" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.identification
            )} />
            <Column field="names" sortable filter filterPlaceholder="Search by name" header="Paciente" style={{ width: '15%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.names
            )} />
            <Column field="hc" sortable header="HC" style={{ width: '10%' }} body={(rowData: patient) => (
              loading ? renderSkeleton() : rowData.hc
            )} />
            <Column field="epi" filter filterPlaceholder="Search by episode" sortable header="Episodio" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.epi
            )} />
            <Column field="bed" filter filterPlaceholder="Search by bed" sortable header="Cama" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.bed
            )} />
            <Column field="gen" filter filterPlaceholder="Search by gender" header="Género" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.gen
            )} />
            <Column field="age" sortable header="Edad" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.age
            )} />
            <Column field="dateIng" sortable header="Fecha de Ingreso" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.dateIng
            )} />
            <Column field="date" sortable header="Fecha de Egreso" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.dateEg
            )} />
            <Column
              field="asig"
              header="Asignado a"
              body={(rowData: tableListPatient) => {
                if (loading) {
                  return renderSkeleton();
                }

                if (authState.role === 'SuperUser') {
                  return rowData.code ? (
                    <AssignPatients codeService={rowData.code} />
                  ) : (
                    <div style={{ border: '1px solid', color: '#f28482', padding: '10px' }}>Sin datos para asignar</div>
                  );
                }

                return rowData.code ? (
                  <AutoAssignPatients codeService={rowData.code} />
                ) : (
                  <div style={{ border: '1px solid', color: '#f28482', padding: '10px' }}>Sin datos para asignar</div>
                );
              }}
            />
            <Column
              field="alerts"
              sortable
              header="Alertas"
              style={{ width: '10%', textAlign: 'center' }}
              headerStyle={{ backgroundColor: '#f5f5f5', color: '#333', fontWeight: 'bold' }}
              body={(rowData: tableListPatient) => {
                let backgroundColor = '#fff';
                let border = '#fff';
                switch (true) {
                  case rowData.alerts > 10:
                    backgroundColor = '#FCAEAE';
                    border = '3px solid #FF8989'
                    break;
                  case rowData.alerts >= 1 && rowData.alerts <= 9:
                    backgroundColor = '#FFEE93';
                    border = '3px solid #F5D782';
                    break;
                  default:
                    backgroundColor = '#C6EBC5';
                    border = '3px solid #A1C398'
                    break;
                }
                return (
                  loading ? renderSkeleton() : (
                    <div style={{ background: backgroundColor, border: border, borderRadius: '5px', padding: '5px', fontWeight: '600', color: '#333' }}>
                      {rowData.alerts}
                    </div>
                  )
                );
              }}
            />
          </DataTable>
          <Paginator className='paginator-container' first={page * pageSize} rows={pageSize} totalRecords={rowCount} onPageChange={onPageChange} rowsPerPageOptions={[5, 10, 20, 50]} />
        </div>
        <br />
        <div className='container-alerts'>
          <Button type="button" variant='contained' style={{ backgroundColor: '#000b86de' }}>
            Crear alerta
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ListUsers;
