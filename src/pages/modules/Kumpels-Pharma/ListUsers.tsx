import { useEffect, useState, useMemo, useContext } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { useFetch } from '../../../hooks/useFetch';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import { patient, patientsData, tableListPatient } from '../../../interfaces/patientsInterface';
import '../../../config/localeconfig';
import { Skeleton } from 'primereact/skeleton';
import AuthContext from '../../../hooks/auth/authContextProvider';
import { useNavigate } from 'react-router-dom';
import { Filter, listPageFilter } from '../../../interfaces/pharma/componentsInterface';
import { AssignPatients } from './AssignPatients';
import { AutoAssignPatients } from './AutoAssignPatient';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';
import FormAlertsModal from './FormAlertsModal';
import CustomFilter from '../../../components/pharma/CustomFilter';
import * as XLSX from 'xlsx';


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

  // Función para enviar los datos procesados al servidor
  // 1. Cambiamos la lógica para que acepte cualquier estructura de datos (any)
  const sendClinicalData = async (clinicalData: any[]) => {
    // 1. Sacamos el nombre del usuario para el log
    const userName = (authState as any).user?.name || (authState as any).username || 'Usuario QF';

    // 2. Apuntamos a la ruta correcta en tu API (alerts/ingest-excel)
    // Usamos 'as any' para que TypeScript no moleste con las interfaces
    const resp = await (fetchData as any)('alerts/ingest-excel', 'POST', undefined, {
      data: clinicalData,
      uploadDate: new Date().toISOString(),
      user: userName
    });

    if (resp) {
      alert("¡Sincronización Exitosa!\n\nLos datos han sido recibidos por el servidor y están siendo procesados.");
      // Esto refresca la tabla para ver si hay nuevas alertas
      setPage(0);
    } else {
      // Si llega aquí es porque el servidor respondió algo distinto a 200/201
      alert("Error al guardar: Verifica la consola del servidor.");
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target?.result;
        const workbook = XLSX.read(arrayBuffer, { type: 'buffer' });

        // 1. Verificación de hojas
        const requiredSheets = ["Pacientes", "Paraclínicos", "Prescripción"];
        const missingSheets = requiredSheets.filter(sh => !workbook.SheetNames.includes(sh));

        if (missingSheets.length > 0) {
          alert(`No se encontraron las pestañas: ${missingSheets.join(", ")}.\n\nPor favor, verifica que el archivo sea el correcto.`);
          return;
        }

        // 2. Convertir a JSON con valor por defecto para detectar vacíos
        const rawPacientes: any[] = XLSX.utils.sheet_to_json(workbook.Sheets["Pacientes"], { defval: "" });
        const rawParaclinicos: any[] = XLSX.utils.sheet_to_json(workbook.Sheets["Paraclínicos"], { defval: "" });
        const rawPrescripciones: any[] = XLSX.utils.sheet_to_json(workbook.Sheets["Prescripción"], { defval: "" });
        const idsValidos = new Set(rawPacientes.map(p => p.identification?.toString().trim()));

        let listaErrores: string[] = [];

        // 3. Validación y Cruce de datos
        const clinicalData = rawPacientes.map((paciente, index) => {
          const rowNum = index + 2;
          const id = paciente.identification?.toString().trim();

          // Validar ID del paciente
          if (!id) {
            listaErrores.push(`- Fila ${rowNum} (Pacientes): Falta la identificación.`);
          }

          // Validar Paraclínicos
          const misParaclinicos = rawParaclinicos.filter(p => p.id_patient?.toString().trim() === id);
          if (id && misParaclinicos.length === 0) {
            listaErrores.push(`- Paciente ${id}: No tiene ningún registro en la hoja de Paraclínicos.`);
          } else {
            misParaclinicos.forEach(p => {
              if (!p.current_weight || p.current_weight === "") listaErrores.push(`- Paciente ${id}: Falta el PESO.`);
              if (!p.creatinine || p.creatinine === "") listaErrores.push(`- Paciente ${id}: Falta la CREATININA.`);
            });
          }

          // Validar Prescripciones
          const misPrescripciones = rawPrescripciones.filter(pr => pr.id_patient?.toString().trim() === id);
          misPrescripciones.forEach(pr => {
            if (!pr.dose || pr.dose === "") {
              listaErrores.push(`- Paciente ${id}: Medicina (${pr.kumpels_code || 'S/C'}) no tiene dosis.`);
            }
          });

          return { ...paciente, laboratorios: misParaclinicos, prescripciones: misPrescripciones };
        });

        rawPrescripciones.forEach((pr, index) => {
          const idPres = pr.id_patient?.toString().trim();
          if (idPres && !idsValidos.has(idPres)) {
            listaErrores.push(`- Hoja Prescripción (Fila ${index + 2}): El ID ${idPres} no existe en la lista de Pacientes.`);
          }
        });
        // --- MOSTRAR RESULTADOS AL USUARIO ---

        // ... dentro de handleFileUpload ...
        if (listaErrores.length > 0) {
          const mostrarErrores = listaErrores.slice(0, 10).join("\n");
          const extra = listaErrores.length > 10 ? `\n... y ${listaErrores.length - 10} errores más.` : "";
          alert(`SE ENCONTRARON ERRORES:\n\n${mostrarErrores}${extra}\n\nCorrige el Excel y vuelve a intentarlo.`);
        } else {
          // CAMBIO AQUÍ: En lugar de solo el alert, disparamos la carga
          const confirmar = window.confirm(`✅ EXCEL VALIDADO:\n- ${clinicalData.length} Pacientes listos.\n\n¿Deseas cargar esta información al sistema ahora mismo?`);

          if (confirmar) {
            sendClinicalData(clinicalData);
          }
        }

      } catch (error) {
        alert("ERROR CRÍTICO:\nHubo un fallo técnico al intentar leer el archivo. Asegúrate de que no esté protegido con contraseña o dañado.");
      }
    };

    reader.readAsArrayBuffer(file);
    event.target.value = "";
  };

  // Renderizado del componente
  return (
    <div className='list-users-container'>
      <div className='table-container'>
        <div className="card">

          <div className='wrapper__table'>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ margin: '10px', fontSize: '1rem' }}>Lista de pacientes</span>
              {/* CONTENEDOR DEL BOTÓN DE SUBIDA */}
              <div style={{ display: 'inline-block' }}>
                <input
                  type="file"
                  id="excel-upload"
                  accept=".xlsx, .xls"
                  style={{ display: 'none' }}
                  onChange={handleFileUpload}
                />
                <label
                  htmlFor="excel-upload"
                  style={{
                    backgroundColor: '#1D6F42', // Verde oficial Excel más profundo
                    color: 'white',
                    padding: '10px 18px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    fontWeight: '600',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s ease',
                    border: '1px solid #165633'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#165633';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#1D6F42';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                  }}
                >
                  <i className="fa-solid fa-file-excel" style={{ marginRight: '10px', fontSize: '1.1rem' }}></i>
                  Cargar Datos
                </label>
              </div>
              <CustomFilter columns={columnsFilter} onApplyFilters={handleApplyFilters} onExportData={exportToCsvData} />
            </div>

            {/* 1. Agrega este bloque justo antes del DataTable para activar el cursor y el hover */}
            <style>
              {`
    .clickable-row {
      cursor: pointer !important;
      transition: background-color 0.2s ease;
    }
    .clickable-row:hover {
      background-color: #f0f4f8 !important; /* Un azul muy claro para indicar selección */
    }
    /* Evita que los botones de asignación disparen el clic de la fila */
    .stop-propagation {
      cursor: default;
    }
  `}
            </style>

            <DataTable
              value={data}
              removableSort
              tableStyle={{
                minWidth: '40rem',
                border: '1px solid #f5f5f5',
                fontSize: '.8rem'
              }}
              size='normal'
              // --- LÓGICA DE NAVEGACIÓN ---
              onRowClick={(e) => {
                const rowData = e.data as tableListPatient;
                if (rowData.code) {
                  handleDetailClick(rowData.patient_code, rowData.code);
                }
              }}
              // --- ASIGNACIÓN DE LA CLASE CSS ---
              rowClassName={(rowData) => ({
                'clickable-row': rowData.code
              })}
            >
              {/* No olvides envolver tus componentes de Asignación en un div con e.stopPropagation() 
      como te mostré antes, para que al asignar no se abra el detalle por error */}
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
                  let label = '';

                  // Determinamos el nivel de alerta
                  switch (true) {
                    case rowData.alerts >= 10:
                      backgroundColor = '#E13939';
                      label = 'Peligroso';
                      break;
                    case rowData.alerts > 1 && rowData.alerts <= 9:
                      backgroundColor = '#FFC728';
                      label = 'Moderado';
                      break;
                    default:
                      backgroundColor = '#48C140';
                      label = 'Normal';
                      break;
                  }

                  return loading ? (
                    renderSkeleton()
                  ) : (
                    <div
                      onClick={(e) => {
                        e.stopPropagation(); 
                        setUserId(rowData.patient_code);
                        setEpisodeId(rowData.code);

                        navigate(`/details-patient/alerts`);
                      }}
                      style={{
                        margin: '0 auto',
                        textAlign: 'center',
                        minWidth: '130px',
                        padding: '6px 12px',
                        background: backgroundColor,
                        borderRadius: '20px',
                        fontWeight: '600',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}
                    >
                      {`${label} (${rowData.alerts})`}
                    </div>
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