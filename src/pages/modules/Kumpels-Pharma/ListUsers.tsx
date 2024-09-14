import { useEffect, useState, useMemo, useContext } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { useFetch } from '../../../hooks/UseFetch';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import { patient, patientsData, tableListPatient } from '../../../interfaces/patientsInterface';
import '../../../config/localeconfig';
import { Skeleton } from 'primereact/skeleton';
import AuthContext from '../../../hooks/auth/AuthContextProvider';
import { useNavigate } from 'react-router-dom';
import { Filter, listPageFilter } from '../../../interfaces/pharma/componentsInterface';
import { AssignPatients } from './AssignPatients';
import { AutoAssignPatients } from './AutoAssignPatient';
import { useUserContext } from '../../../hooks/ContextProviderDetailsPatient';
import FormAlertsModal from './FormAlertsModal';
import CustomFilter from '../../../components/pharma/CustomFilter';


/**
 * Componente ListUsers que muestra la lista general de usuarios
 * 
 * Este componente muestra la tabla general de pacientes junto a sus filtros exportación y paginación. Así mismo, tiene sus validaciones pertinentes.
 * El componente hace un llamado al enpoint patients/get-patients
 * 
 * @component
 * @returns {JSX.Element} El componente Medications.
 */
const ListUsers = (): JSX.Element => {

  // Contexto de autenticación del usuario para saber los permisos y poder asignar pacientes o auto asignarse
  const { authState } = useContext(AuthContext);

  // Hook personalizado para manejar las solicitudes 
  const { fetchData, loading } = useFetch<listPageFilter, patientsData>();

  // Estado local para almacenar los datos de pacientes
  const [rows, setRows] = useState<tableListPatient[]>([]);

  // Estados locales para el control de paginación
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [rowCount, setRowCount] = useState(0);
  const [rowDisp, setRowDisp] = useState(0);

  // Estado local para mostrar/ocultar el modal de alertas
  const [isVisible, setIsVisible] = useState(false);

  // Estado local para almacenar el número de pacientes activos
  const [patientActive, setPatientActive] = useState(0);

  // Hook de navegación para redireccionar a detalles del paciente
  const navigate = useNavigate();

  // Estado local para almacenar los filtros aplicados
  const [filters, setFilters] = useState<Filter[]>([]);

  // Contexto personalizado para manejar el estado del usuario
  const { setUserId, setEpisodeId } = useUserContext();

  // Definición de las columnas para los filtros
  const columnsFilter = [
    { field: 'period_start', headerName: 'Fecha ingreso', type: 'date' },
    { field: 'period_end', headerName: 'Fecha egreso', type: 'date' },
    { field: 'iactive', headerName: 'Inactivo', type: 'boolean' },
    { field: 'active', headerName: 'Activo', type: 'boolean' },
    { field: 'pharma', headerName: 'Farmacéutico', type: 'string' },
    { field: 'alerts', headerName: 'Alerta', type: 'number' },
  ];


  // Efecto para cargar los datos de los pacientes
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
          // Mapeo de datos recibidos a formato de tabla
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
          // Actualización de los estados locales
          setRowDisp(resp.patients[0].max_query);
          setRows(fetchedRows);
          setRowCount(resp.totalPatients);
          setPatientActive(resp.totalPatientsActive);
        } else {
          setRows([]);
          setRowCount(resp.totalPatients);
          setRowDisp(0);
        }
      } else {
        setRowDisp(0);
      }
    };

    fetchPatientsData();
  }, [page, pageSize, filters]);


  useEffect(() => {
    setUserId('');
    setEpisodeId('');

  }, []);

  // Memorización de los datos de pacientes para mejorar el rendimiento
  const data = useMemo(() => rows, [rows]);

  // Manejador de cambio de página en la tabla
  const onPageChange = (event: any) => {
    setPage(event.page);
    setPageSize(event.rows);
  };

  // Función para renderizar un esqueleto durante la carga
  const renderSkeleton = () => (
    <Skeleton width="100%" height="20px" />
  );

  // Función para manejar el clic en el detalle del paciente
  const handleDetailClick = (id: string, episode: string) => {
    setUserId(id)
    setEpisodeId(episode);
    navigate(`/details-patient`);
  };

  // Función para abrir el modal de alertas
  const handleOpen = () => {
    setIsVisible(true);
  };

  // Función para cerrar el modal de alertas
  const handleClose = () => {
    setIsVisible(false);
  };

  // Función para aplicar los filtros seleccionados
  const handleApplyFilters = (filtersGet: any[]) => {
    const transformedFilters = filtersGet.map((filter) => {
      let value;
      if (filter.pattern === 'range') {
        value = [filter.startValue, filter.endValue];
      } else if (filter.pattern === 'custom' && filter.second_operator) {
        value = [filter.startValue, filter.endValue];
      } else {
        value = filter.value;
      }

      return {
        field: filter.field,
        value: value,
        pattern: filter.field === 'active' ? 'equals' : filter.pattern,
        operator: filter.operator || '',
        second_operator: filter.second_operator || '',
        type: filter.type,
      };
    });
    setPage(0);

    setFilters(transformedFilters);
  };

  // Función para exportar datos a CSV
  const exportToCsvData = () => {
    const headers = [
      'Estado', 'Identificación', 'Paciente', 'HC', 'Episodio', 'Cama', 'Género', 'Edad', 'Fecha de Ingreso', 'Fecha de Egreso', 'Alertas'
    ];

    const csvContent = [
      headers.join(',')
    ];

    rows.forEach(row => {
      const rowData = [
        row.isActive,
        row.identification,
        row.names,
        row.hc,
        row.epi,
        row.bed,
        row.gen,
        row.age,
        row.dateIng,
        row.dateEg,
        row.alerts
      ];

      csvContent.push(rowData.join(','));
    });

    const csvString = csvContent.join('\n');

    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });

    const filename = 'pacientes.csv';

    const link = document.createElement('a');

    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Renderizado del componente
  return (
    <div className='list-users-container'>
      <div className='table-container'>
        <div className="card">

          <div className='wrapper__table'>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ margin: '10px', fontSize: '1rem' }}>Lista de pacientes</span>
              <CustomFilter columns={columnsFilter} onApplyFilters={handleApplyFilters} onExportData={exportToCsvData} />
            </div>
            <DataTable value={data} removableSort tableStyle={{ minWidth: '40rem', border: '1px solid #f5f5f5', fontSize: '.8rem' }} size='normal'>
              <Column field="status" header="Estado" body={(rowData: tableListPatient) => (
                loading ? renderSkeleton() : (
                  <span style={{
                    borderRadius: '50%',
                    backgroundColor: rowData.isActive ? '#48C140' : '#E13939',
                    height: '12px',
                    width: '12px',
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

                  if (authState.role?.includes('SuperUser')) {
                    return rowData.code ? (
                      <AssignPatients codeService={rowData.code} />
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
                    case rowData.alerts >= 10:
                      backgroundColor = '#E13939';
                      break;
                    case rowData.alerts > 1 && rowData.alerts <= 9:
                      backgroundColor = '#FFC728';
                      break;
                    default:
                      backgroundColor = '#48C140';
                      break;
                  }
                  return (
                    loading ? renderSkeleton() : (
                      <div style={{
                        margin: '0 auto',
                        textAlign: 'center',
                        maxWidth: '25px',
                        height: '25px',
                        background: backgroundColor,
                        border: border,
                        borderRadius: '50%',
                        padding: '4px',
                        fontWeight: '600',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {rowData.alerts}
                      </div>
                    )
                  );
                }}
              />

            </DataTable>
            <div className='table__footer'>
              <small>Registros disponibles: <b>{rowDisp}</b></small>
              <br />
              <small>Pacientes activos: <b>{patientActive}</b> </small>
              <br />
              <small>Total de pacientes: <b>{rowCount}</b></small>
            </div>
          </div>

          <Paginator className='paginator-container' first={page * pageSize} rows={pageSize} totalRecords={rowDisp} onPageChange={onPageChange} rowsPerPageOptions={[5, 10, 20, 50]} />
        </div>

        <div className='container__alerts'>
          {isVisible && (

            <FormAlertsModal visible={isVisible} onClose={handleClose} episode_id={''} onSave={() => { }} />
          )
          }
          <button onClick={handleOpen} type="button" className='btn__alert'>
            Crear alerta
          </button>
        </div>
      </div >
    </div >
  );
};

export default ListUsers;