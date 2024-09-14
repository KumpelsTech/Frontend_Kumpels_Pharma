import { useState, useEffect } from 'react';
import { useFetch } from '../../../hooks/UseFetch';
import { Filter, listPageFilter } from '../../../interfaces/pharma/componentsInterface';
import { DataAllMedications, DataMedications, MedicationsUniquePrescription } from '../../../interfaces/pharma/medicationInterface';
import { useUserContext } from '../../../hooks/ContextProviderDetailsPatient';
import TableGeneral from '../../../components/pharma/TableGeneral';
import CustomFilter from '../../../components/pharma/CustomFilter';

/**
 * Componente Medications
 * 
 * Este componente muestra dos tablas: una lista de prescripciones y un registro de medicamentos unicos del paciente.
 * Utiliza el contexto del usuario para obtener el uuid del episodio actual o episode_of_care del paciente y realiza solicitudes
 *  a los endpoints patients/medications/get-all-prescription y patients/medications/get-all-medications-prescription
 * 
 * @component
 * @returns {JSX.Element} El componente Medications.
 */
export const Medications = (): JSX.Element => {

    // Obtiene el uuid del episodio del contexto del usuario
    const { episodeId } = useUserContext();

    // Hook personalizado para realizar las solicitudes
    const { fetchData, loading } = useFetch<listPageFilter, DataAllMedications>();

    // Hook personalizado para realizar la solicitud de amount
    const { fetchData: amountCom, loading: _ } = useFetch<{ uuid: string, amount: number }, {}>();

    // Hook personalizado para realizar solicitudes
    const { fetchData: medicamentosFetch, loading: loadingMed } = useFetch<listPageFilter, MedicationsUniquePrescription[]>();

    // Estado local para los filtros aplicados
    const [filters, setFilters] = useState<any[]>([]);

    const [allPres, setAllPres] = useState(0);

    const [allPresActive, setAllPresActive] = useState(0);

    const [unidentCount, setUnidentCount] = useState(0);

    // Estado inicial para las tablas
    const initialTableState = {
        page: 0,
        pageSize: 5,
        rows: [],
        totalRecords: 0,
    };

    // Estados locales para almacenar los datos de las dos tablas
    const [allMedicationsTable, setAllMedicationsTable] = useState(initialTableState);
    const [uniqueMedicationsTable, setUniqueMedicationsTable] = useState(initialTableState);

    // Definición de las columnas para la tabla de todas las prescripciones
    const columnsAllMedications = [
        { field: 'name', headerName: 'Nombre y presentación' },
        { field: 'code', headerName: 'Código' },
        { field: 'potency', headerName: 'Potencia' },
        { field: 'amount', headerName: 'Cantidad' },
        { field: 'dose', headerName: 'Dosis' },
        { field: 'frecuency', headerName: 'Frecuencia' },
        { field: 'route', headerName: 'Vía' },
        { field: 'date', headerName: 'Fecha' },
        { field: 'status', headerName: 'Estado' },
    ];

    // Definición de las columnas para la tabla de medicamentos únicos
    const columnsUniqueMedications = [
        { field: 'code', headerName: 'Código medicamento' },
        { field: 'nameMedication', headerName: 'Nombre' },
        { field: 'date', headerName: 'Registro reciente' },
        { field: 'alert', headerName: 'Alertas' },
    ];

    // Definición de las columnas para el filtro personalizado
    const columnsFilter = [
        { field: 'date_start', headerName: 'Fecha inicial', type: 'date' },
        { field: 'date_end', headerName: 'Fecha final', type: 'date' },
        { field: 'medication_name', headerName: 'Nombre Médicamento', type: 'string' },
        { field: 'active', headerName: 'Activo', type: 'boolean' },
        { field: 'iactive', headerName: 'Inactivo', type: 'boolean' }
    ];

    /**
     * Función generalizada que agrupa los dos llamados para obtener datos de las tablas desde el endpoint especificado
     * 
     * @param {Function} fetchFunc - La función de fetch llamadas anteriormente que se van a usar según el llamado especifico tanto para tabla 1 o 2.
     * @param {string} endpoint - El endpoint de la API desde donde obtener los datos.
     * @param {Function} setData - La función para establecer los datos en el estado.
     * @param {number} page - La página actual de la tabla.
     * @param {number} pageSize - El tamaño de página de la tabla.
     * @param {string} episodeId - El ID del episodio actual.
     */
    const fetchTableData = async (fetchFunc: Function, endpoint: string, setData: Function, page: number, pageSize: number, episodeId: string) => {
        try {

            let response;

            if (!filters.length) {
                // Llamado sin filtros
                response = await fetchFunc(endpoint, 'POST', undefined, {
                    page: page + 1,
                    pageSize,
                    uuid: episodeId || ''
                });
            } else {
                // Llamado con filtros
                response = await fetchFunc(endpoint, 'POST', undefined, {
                    page: page + 1,
                    pageSize,
                    filters,
                    uuid: episodeId || ''
                });
            }
            // Según el llamado o se renderiza a las prescripciones o a los medicamentos unicos
            if (response) {
                const rows = endpoint.includes('get-all-prescription')
                    ? response.prescriptionsWithMedication.map((pres: DataMedications) => ({
                        code_pres: pres.prescription.code_pres,
                        id: pres.prescription.row_number,
                        name: pres.medication[0]?.medication_description || 'Sin identificación',
                        code: pres.medication[0]?.code || pres.prescription.unidentified_medication,
                        potency: pres.medication[0]?.concatenated_strength || 'Sin identificación',
                        amount: pres.prescription.quantity,
                        dose: pres.prescription.dose || '',
                        frecuency: pres.prescription.frecuency || '',
                        route: pres.prescription.route || '',
                        date: pres.prescription.date_start || '',
                        status: pres.prescription.status || false,
                        formDescription: pres.medication[0]?.form_description || '',
                        max_query: pres.prescription.max_query
                    }), setAllPres(response.all_prescription), setAllPresActive(response.all_active), setUnidentCount(parseInt(response.unident_count)))
                    : response.map((data: MedicationsUniquePrescription) => ({
                        code: data.medication_code,
                        nameMedication: data.name_format,
                        date: data.date,
                        alert: data.total_alerts
                    }));


                const totalRecords = endpoint.includes('get-all-prescription') ? parseInt(response.prescriptionsWithMedication[0].prescription.max_query) : response[0]?.total_records;

                setData({ page, pageSize, rows, totalRecords });
            }
        } catch (error) {
            console.error(`Error fetching data from ${endpoint}:`, error);
        }
    };

    useEffect(() => {
        fetchTableData(medicamentosFetch, 'patients/medications/get-all-medications-prescription', setUniqueMedicationsTable, uniqueMedicationsTable.page, uniqueMedicationsTable.pageSize, episodeId || '');
    }, []);


    useEffect(() => {
        fetchTableData(fetchData, 'patients/medications/get-all-prescription', setAllMedicationsTable, allMedicationsTable.page, allMedicationsTable.pageSize, episodeId || '');
    }, [fetchData, allMedicationsTable.page, allMedicationsTable.pageSize, episodeId, filters]);

    useEffect(() => {
        fetchTableData(medicamentosFetch, 'patients/medications/get-all-medications-prescription', setUniqueMedicationsTable, uniqueMedicationsTable.page, uniqueMedicationsTable.pageSize, episodeId || '');
    }, [medicamentosFetch, uniqueMedicationsTable.page, uniqueMedicationsTable.pageSize, episodeId]);

    /**
     * Función para manejar el cambio de página en las tablas
     * 
     * @param {Function} setTableData - La función para establecer los datos de la tabla en el estado.
     * @returns {Function} - Una función que actualiza el estado de la tabla con los nuevos datos de paginación.
     */
    const onPageChange = (setTableData: Function): (e: { first: number; rows: number; }) => void => (e) => {
        setTableData((prevState: Function) => ({
            ...prevState,
            page: e.first / e.rows,
            pageSize: e.rows,
        }));
    };

    /**
     * Función para aplicar los filtros personalizados
     * 
     * @param {Array} filtersGet - Los filtros obtenidos del componente CustomFilter.
     */
    const handleApplyFilters = (filtersGet: Filter[]) => {
        const transformedFilters = filtersGet.map((filter: any) => ({
            field: filter.field,
            value: filter.pattern === 'range' ? [filter.startValue, filter.endValue] : filter.value,
            pattern: filter.pattern,
            type: filter.type
        }));
        setFilters(transformedFilters);
        setAllMedicationsTable(initialTableState);
    };


    /**
 * Función para exportar los datos de las tablas a CSV
 */
    const exportToCsvData = () => {
        // Cabeceras para el archivo CSV
        const headers = [
            'Nombre y presentación',
            'Código',
            'Potencia',
            'Cantidad',
            'Dosis',
            'Frecuencia',
            'Vía',
            'Fecha',
            'Estado'
        ];

        // Contenido CSV inicializado con las cabeceras
        const csvContent = [
            headers.join(',')
        ];

        // Función auxiliar para procesar filas de datos y convertirlas en cadenas CSV
        const processRowsToCsv = (rows: any[]) => {
            return rows.map(row => {
                const rowData = [
                    row.name,
                    row.code,
                    row.potency,
                    row.amount,
                    row.dose,
                    row.frecuency,
                    row.route,
                    row.date,
                    row.status
                ];

                return rowData.join(',');
            });
        };

        // Añadir filas de datos de ambas tablas al contenido CSV
        csvContent.push(...processRowsToCsv(allMedicationsTable.rows));
        csvContent.push(...processRowsToCsv(uniqueMedicationsTable.rows));

        // Unir líneas CSV en un solo string CSV
        const csvString = csvContent.join('\n');

        // Crear objeto Blob para descargar el archivo CSV
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });

        // Nombre del archivo CSV
        const filename = 'medications_data.csv';

        // Crear un enlace para descargar el archivo CSV
        const link = document.createElement('a');

        if (link.download !== undefined) {
            // Crear URL para el Blob y configurar el enlace para descarga
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);

            // Agregar el enlace al documento, simular clic y eliminar el enlace
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };


    const updateAmount = (newState: { index: string, value: number }) => {

        const amountresp = async () => {
            try {

                await amountCom('patients/medications/apply-amount', 'PATCH', undefined, { 'uuid': newState.index, 'amount': newState.value });

            } catch (error) {
                console.error(`Error fetching data :`, error);
            }
        }

        amountresp();
    };


    return (
        <section className='wrapper__table_medication' style={{ width: '100%' }}>
            <div className='wrapper__table_medication__content'>
                <div className='wrapper__table_medication__content__options'>
                    <span><b>Lista de prescripciones</b></span>
                    <CustomFilter columns={columnsFilter} onApplyFilters={handleApplyFilters} onExportData={exportToCsvData} />
                </div>

                <TableGeneral
                    data={{ columns: columnsAllMedications, rows: allMedicationsTable.rows }}
                    first={allMedicationsTable.page * allMedicationsTable.pageSize}
                    rows={allMedicationsTable.pageSize}
                    totalRecords={allMedicationsTable.totalRecords}
                    onPageChange={onPageChange(setAllMedicationsTable)}
                    loading={loading}
                    onChangeAmount={updateAmount}

                />
                <div style={{ border: '1px solid #ddd', display: 'flex', justifyContent: 'flex-end', gap: '15px', padding: '10px', borderRadius: '10px' }}>
                    <span>Total de prescripciones no identificadas: <b> {unidentCount}</b></span>
                    <span>Total de prescripciones: <b> {allPres}</b></span>
                    <span>Total de prescripciones activas: <b> {allPresActive}</b></span>
                </div>
            </div>
            <div className='wrapper__table_medication__content'>
                <span><b>Registro de medicamentos</b></span>
                <TableGeneral
                    data={{ columns: columnsUniqueMedications, rows: uniqueMedicationsTable.rows }}
                    first={uniqueMedicationsTable.page * uniqueMedicationsTable.pageSize}
                    rows={uniqueMedicationsTable.pageSize}
                    totalRecords={uniqueMedicationsTable.totalRecords}
                    onPageChange={onPageChange(setUniqueMedicationsTable)}
                    loading={loadingMed}
                />
            </div>
        </section>
    );
}

export default Medications;
