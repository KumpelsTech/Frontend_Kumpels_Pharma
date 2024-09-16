import { useEffect, useState, useMemo } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { useFetch } from '../../../hooks/useFetch';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import { patient, patientsData, tableListPatient } from '../../../interfaces/patientsInterface';
import '../../../config/localeconfig';
import { Skeleton } from 'primereact/skeleton';
import { listPageFilter } from '../../../interfaces/pharma/componentsInterface';
import { useNavigate } from 'react-router-dom';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';
import Distribuction from '../../../components/on_time/Distribution';
import Returns from '../../../components/on_time/Returns';
import ModalFilters from '../../../components/on_time/ModalFilters';

const ListUsers = (): JSX.Element => {
  const { fetchData, loading } = useFetch<listPageFilter, patientsData>();
  const [rows, setRows] = useState<tableListPatient[]>([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [rowCount, setRowCount] = useState(0);
  const navigate = useNavigate();
  const { setUserId, setEpisodeId, episodeId: _ } = useUserContext();
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const fetchPatientsData = async () => {
      const resp = await fetchData('patients/get-patients', 'POST', undefined, { page: page + 1, pageSize });

      if (resp) {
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
      } else {
        setRows([]);
        setRowCount(0);
      }
    };

    fetchPatientsData();
  }, [page, pageSize, fetchData]);

  const data = useMemo(() => rows, [rows]);

  const onPageChange = (event: any) => {
    setPage(event.page);
    setPageSize(event.rows);
  };

  const handleDetailClick = (id: string, episode: string) => {
    setUserId(id);
    setEpisodeId(episode);
    navigate(`/ontime/details-patient`);
  };

  const renderSkeleton = () => (
    <Skeleton width="100%" height="20px" />
  );

  const renderAlerts = (rowData: tableListPatient) => {
    let alertClass = 'alert-indicator alert-default';

    if (rowData.alerts >= 1) {
      alertClass = 'alert-indicator alert-high';
    }

    return <span className={alertClass}>{rowData.alerts}</span>;
  }


  return (
    <div className='list-users-container'>
      <div className='table-container'>
        <div className="card">
          <div className='options_container' style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <div className='filters_container'>
              <button className='btn__filter' onClick={() => setModalVisible(true)}>
                <i className="fa-solid fa-filter"></i>
              </button>

              <span>Línea 1</span>
            </div>
            <div className='steps_container'>
              <div className="steps_container__child">
                <div id="statusVoid"></div>
                <span>Vacío</span>
              </div>
              <div className="steps_container__child">
                <div id="statusInclide"></div>
                <span>Pendiente</span>
              </div>
              <div className="steps_container__child">
                <div id="statusProgrees"></div>
                <span>En curso</span>
              </div>
              <div className="steps_container__child">
                <div id="statusComplete"></div>
                <span>Completado</span>
              </div>
              <div className="steps_container__child">
                <div id="statusError"></div>
                <span>Error</span>
              </div>
            </div>
          </div>
          <div className='wrapper__table'>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ margin: '10px', fontSize: '1rem' }}>Lista de pacientes</span>
            </div>
            <DataTable value={data} tableStyle={{ minWidth: '40rem', border: '1px solid #f5f5f5', fontSize: '.8rem' }} size='normal'>
              <Column
                style={{ width: '5%' }}
                header="Detalle"
                body={(rowData: tableListPatient) => (
                  loading ? renderSkeleton() : (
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
              <Column field="bed" header="Cama" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
                loading ? renderSkeleton() : rowData.bed
              )} />
              <Column field="identification" header="Identificación" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
                loading ? renderSkeleton() : rowData.identification
              )} />
              <Column field="names" header="Paciente" style={{ width: '15%' }} body={(rowData: tableListPatient) => (
                loading ? renderSkeleton() : rowData.names
              )} />
              <Column align={'center'} field="names" header="Distribución" style={{ width: '15%' }} body={(rowData: tableListPatient) => (
                loading ? renderSkeleton() : <Distribuction />
              )} />
              <Column align={'center'} field="hc" header="Devoluciones" style={{ width: '10%' }} body={(rowData: tableListPatient) => (
                loading ? renderSkeleton() : <Returns />
              )} />
              <Column
                align={'center'}
                field="epi"
                header="Mensajes Nuevos"
                style={{ width: '10%' }}
                body={(rowData) => renderAlerts(rowData)}
              />
            </DataTable>
          </div>
          <Paginator
            className='paginator-container'
            first={page * pageSize}
            rows={pageSize}
            totalRecords={rowCount}
            onPageChange={onPageChange}
            template="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
            rowsPerPageOptions={[5, 10, 20, 50]}
          />
        </div>
        <ModalFilters visible={modalVisible} onHide={() => setModalVisible(false)} />
      </div>
    </div>
  );
};

export default ListUsers;
