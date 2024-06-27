import { useEffect, useState, useMemo, useContext } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { useFetch } from '../../hooks/useFetch';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import { patient, patientsData, tableListPatient } from '../../interfaces/patientsInterface';
import '../../config/localeconfig';
import { locale } from 'primereact/api';
import { Skeleton } from 'primereact/skeleton';
import AuthContext from '../../hooks/auth/authContextProvider';
import { useNavigate } from 'react-router-dom';
import { listPageFilter } from '../../interfaces/componentsInterface';
import { AssignPatients } from './AssignPatients';
import { AutoAssignPatients } from './AutoAssignPatient';
import { useUserContext } from '../../hooks/contextProviderDetailsPatient';
import FormAlertsModal from './FormAlertsModal';
import CustomFilter from '../../components/CustomFilter';

const ListUsers = () => {

  locale('es');

  const { authState } = useContext(AuthContext);
  const { fetchData, loading } = useFetch<listPageFilter, patientsData>();
  const [rows, setRows] = useState<tableListPatient[]>([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [rowCount, setRowCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [patientActive, setPatientActive] = useState(0);
  const navigate = useNavigate();
  const [filters, setFilters] = useState<any[]>([]);
  const { setUserId, setEpisodeId } = useUserContext();
  const columnsFilter = [
    { field: 'period_start', headerName: 'Fecha ingreso' },
    { field: 'period_end', headerName: 'Fecha egreso' },
    { field: 'active', headerName: 'Inactivo' },
    { field: 'pharma', headerName: 'Farmacéutico' },
  ];

  useEffect(() => {
    const fetchPatientsData = async () => {
      let resp;
      if (filters.length >= 1) {
        resp = await fetchData('patients/get-patients', 'POST', undefined, { page: page + 1, pageSize, filters });
      } else {
        resp = await fetchData('patients/get-patients', 'POST', undefined, { page: page + 1, pageSize });
      }
      if (resp) {
        if (resp.patients) {

          const fetchedRows: tableListPatient[] = resp.patients.map((rowData: patient) => ({
            isActive: rowData.isActive,
            code: rowData.code,
            identification: rowData.identificationFormat,
            names: rowData.name,
            hc: rowData.history_clinic || 'No asignado',
            epi: rowData.code_episode || 'No asignado',
            bed: rowData.bed || 'No asignado',
            gen: rowData.sex,
            age: parseInt(rowData.age),
            dateIng: rowData.period_start || 'Sin fecha de inicio',
            dateEg: rowData.period_end || 'Usuario activo',
            alerts: rowData.alerts,
            patient_code: rowData.patient_code
          }));
          setRows(fetchedRows);
          setRowCount(resp.totalPatients);
          setPatientActive(resp.totalPatientsActive);
        } else {
          setRows([]);
          setRowCount(resp.totalPatients);
        }
      }
    };

    fetchPatientsData();
  }, [page, pageSize, fetchData, filters]);

  const data = useMemo(() => rows, [rows]);

  const onPageChange = (event: any) => {
    setPage(event.page);
    setPageSize(event.rows);
  };

  const renderSkeleton = () => (
    <Skeleton width="100%" height="20px" />
  );

  const handleDetailClick = (id: string, episode: string) => {
    setUserId(id)
    setEpisodeId(episode);
    navigate(`/details-patient`);
  };


  const handleOpen = () => {
    setIsVisible(true);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleApplyFilters = (filtersGet: any[]) => {
    const transformedFilters = filtersGet.map((filter) => ({
      field: filter.field,
      value: filter.pattern === 'range' ? [filter.startValue, filter.endValue] : filter.value,
      pattern: filter.field === 'active' ? 'equals' : filter.pattern,
      type: filter.field === 'active' ? 'boolean' : 'string'
    }));
    setFilters(transformedFilters);
    setPage(0);
  };


  return (
    <div className='list-users-container'>
      <div className='table-container'>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>Lista de pacientes</span>

            <CustomFilter columns={columnsFilter} onApplyFilters={handleApplyFilters} />
          </div>
          <DataTable value={data} removableSort tableStyle={{ minWidth: '50rem', border: '1px solid #f5f5f5', fontSize: '.8rem' }} size='small'>
            <Column field="status" header="Estado" body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : (
                <span style={{
                  borderRadius: '50%',
                  backgroundColor: rowData.isActive ? '#48C140' : '#E13939',
                  height: '15px',
                  width: '15px',
                  display: 'inline-block',
                }}></span>
              )
            )} style={{ textAlign: 'center' }} headerStyle={{ backgroundColor: '#f5f5f5', color: '#333', fontWeight: 'bold' }} />

            <Column
              header="Detalle"
              body={(rowData: tableListPatient) => (
                loading ? (
                  <Skeleton width="100%" height="20px" />
                ) : (
                  rowData.code ? (
                    <span
                      onClick={() => handleDetailClick(rowData.patient_code, rowData.code)}
                      style={{
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'center',
                        padding: '10px',
                        borderRadius: '10px'
                      }}
                    >
                      <i className="fa-solid fa-clipboard-user"></i>
                    </span>
                  ) : (
                    <div style={{ fontSize: '0.8rem', color: '#f28482', textAlign: 'center' }}>Sin servicio médico disponible</div>
                  )
                )
              )}
            />

            <Column field="identification" sortable header="Identificación" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.identification
            )} />

            <Column field="names" sortable header="Paciente" style={{ width: '15%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.names
            )} />

            <Column field="hc" sortable header="HC" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.hc
            )} />

            <Column field="epi" sortable header="Episodio" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.epi
            )} />

            <Column field="bed" sortable header="Cama" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.bed
            )} />

            <Column field="gen" sortable header="Género" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.gen
            )} />

            <Column field="age" sortable header="Edad" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.age
            )} />

            <Column field="dateIng" sortable header="Fecha de Ingreso" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.dateIng
            )} />

            <Column field="dateEg" sortable header="Fecha de Egreso" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
              loading ? renderSkeleton() : rowData.dateEg
            )} />

            <Column
              field="asig"
              header="Asignación"
              body={(rowData: tableListPatient) => {
                if (loading) {
                  return renderSkeleton();
                }

                if (authState.role === 'SuperUser') {
                  return rowData.code ? (

                    <AssignPatients codeEp={rowData.code} />
                  ) : (
                    <div style={{ fontSize: '0.8rem', color: '#f28482', textAlign: 'center' }}>Sin servicio médico disponible</div>
                  );
                }

                return rowData.code ? (
                  <AutoAssignPatients codeService={rowData.code} />
                ) : (
                  <div style={{ fontSize: '0.8rem', color: '#f28482', textAlign: 'center' }}>Sin servicio médico disponible</div>
                );
              }}
            />

            <Column
              field="alerts"
              sortable
              header="Alertas"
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
                    backgroundColor = '#FFC728';
                    break;
                  default:
                    backgroundColor = '#48C140';
                    break;
                }
                return (
                  loading ? renderSkeleton() : (
                    <div style={{ fontSize: '.8rem', margin: '0 auto', textAlign: 'center', width: '45%', background: backgroundColor, border: border, borderRadius: '50%', padding: '7px', fontWeight: '600', color: '#fff' }}>
                      {rowData.alerts}
                    </div>
                  )
                );
              }}
            />

          </DataTable>

          <Paginator className='paginator-container' first={page * pageSize} rows={pageSize} totalRecords={rowCount} onPageChange={onPageChange} rowsPerPageOptions={[5, 10, 20, 50]} />
          <span>Número total de pacientes: {rowCount}</span>
          <br />
          <span>Número total de pacientes activos: {patientActive}</span>
        </div>
        <br />
        <div className='container__alerts'>

          <FormAlertsModal visible={isVisible} onClose={handleClose} />

          <button onClick={handleOpen} type="button" className='btn__alert'>
            Crear alerta
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListUsers;


