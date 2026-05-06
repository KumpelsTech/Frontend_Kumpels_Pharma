import { useState, useEffect } from 'react';
import { useFetch } from '../../../hooks/useFetch';
import { Filter, listPageFilter } from '../../../interfaces/pharma/componentsInterface';
import { DataAllMedications, DataMedications, MedicationsUniquePrescription } from '../../../interfaces/pharma/medicationInterface';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';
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
        { field: 'name', headerName: 'Nombre y potencia', flex: 2, minWidth: 250 },
        { field: 'amount', headerName: 'Cantidad' },
        { field: 'dose', headerName: 'Dosis' },
        { field: 'frequency', headerName: 'Frecuencia' }, // Corregido: frequency (con 'q')
        { field: 'route', headerName: 'Vía' },
        { field: 'date_start', headerName: 'Fecha inicio' }, // Separado en Fecha inicio
        { field: 'date_end', headerName: 'Fecha fin' },       // Separado en Fecha fin
        { field: 'status', headerName: 'Estado' },
    ];

    // Definición de las columnas para la tabla de medicamentos únicos
    const columnsUniqueMedications = [
        { field: 'code', headerName: 'Código medicamento' },
        { field: 'nameMedication', headerName: 'Nombre', flex: 2, minWidth: 250 },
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
     * * @param {Function} fetchFunc - La función de fetch llamadas anteriormente que se van a usar según el llamado especifico tanto para tabla 1 o 2.
     * @param {string} endpoint - El endpoint de la API desde donde obtener los datos.
     * @param {Function} setData - La función para establecer los datos en el estado.
     * @param {number} page - La página actual de la tabla.
     * @param {number} pageSize - El tamaño de página de la tabla.
     * @param {string} episodeId - El ID del episodio actual.
     */
    const fetchTableData = async (
        fetchFunc: Function,
        endpoint: string,
        setData: Function,
        page: number,
        pageSize: number,
        episodeId: string
    ) => {

        if (!episodeId || episodeId.length !== 36) {
            console.warn(
                `[Kumpels-DEBUG] UUID no válido o ausente: "${episodeId}"`
            );
            return;
        }

        try {
            console.log(
                `[Kumpels-DEBUG] Iniciando fetch a: ${endpoint} para UUID: ${episodeId}`
            );

            const response = await fetchFunc(
                endpoint,
                'POST',
                undefined,
                {
                    page: page + 1,
                    pageSize,
                    filters: filters.length ? filters : undefined,
                    uuid: episodeId
                }
            );

            console.log(
                `[Kumpels-DEBUG] Respuesta cruda del servidor:`,
                response
            );

            if (!response) return;

            const isPrescriptionEndpoint =
                endpoint.includes('get-all-prescription');

            let rows: any[] = [];
            let totalRecords = 0;

            // =====================================================
            // TABLA PRESCRIPCIONES
            // =====================================================
            if (isPrescriptionEndpoint) {

                console.log(
                    `[Kumpels-DEBUG] Procesando ${response.prescriptionsWithMedication?.length || 0
                    } prescripciones`
                );

                rows = (
                    response.prescriptionsWithMedication || []
                ).map((pres: any) => {

                    console.log(
                        '[Kumpels-DEBUG] PRES FRONT:',
                        pres
                    );

                    // Dentro del .map de prescriptionsWithMedication
                    const nombreMedicamento = pres?.medication?.name_format
                        ? pres.medication.name_format
                        : (pres?.prescription?.unidentified_medication || 'Sin identificación');

                    const potencyValue =
                        pres?.medication?.potency &&
                            String(
                                pres.medication.potency
                            ).trim() !== ''
                            ? pres.medication.potency
                            : pres?.prescription?.dose ||
                            'N/D';

                    return {
                        code_pres:
                            pres?.prescription?.code_pres || '',

                        id:
                            pres?.prescription?.row_number ||
                            Math.random(),

                        name: nombreMedicamento,

                        code:
                            pres?.prescription
                                ?.code_medication ||
                            pres?.prescription
                                ?.unidentified_medication ||
                            'N/A',

                        potency: potencyValue,

                        amount:
                            pres?.prescription?.quantity ||
                            0,

                        dose:
                            pres?.prescription?.dose ||
                            '',

                        // Corregido: mapear 'frequency' en lugar de 'frecuency'
                        frequency: pres?.prescription?.frequency && pres.prescription.frequency !== '0h'
                            ? pres.prescription.frequency
                            : 'N/A',

                        route:
                            pres?.prescription?.route ||
                            '',

                        // Dentro de tu rows = response.prescriptionsWithMedication.map(...)

                        date_start: pres?.prescription?.date_start && pres.prescription.date_start !== 'N/D'
                            ? (isNaN(Number(pres.prescription.date_start))
                                ? pres.prescription.date_start  // Si es un string normal (YYYY-MM-DD)
                                : new Date(Math.round((Number(pres.prescription.date_start) - 25569) * 86400 * 1000)).toLocaleDateString()) // Si es el número de Excel
                            : 'Sin fecha',
                        // Dentro de tu rows = response.prescriptionsWithMedication.map(...)

                        date_end: pres?.prescription?.date_start && pres.prescription.date_start !== 'N/D'
                            ? (isNaN(Number(pres.prescription.date_start))
                                ? pres.prescription.date_start  // Si es un string normal (YYYY-MM-DD)
                                : new Date(Math.round((Number(pres.prescription.date_start) - 25569) * 86400 * 1000)).toLocaleDateString()) // Si es el número de Excel
                            : 'Sin fecha',

                        status:
                            pres?.prescription?.status ||
                            false,

                        max_query:
                            pres?.prescription
                                ?.max_query || 0
                    };
                });

                setAllPres?.(
                    response.all_prescription || 0
                );

                setAllPresActive?.(
                    response.all_active || 0
                );

                setUnidentCount?.(
                    parseInt(
                        response.unident_count || '0'
                    )
                );

                totalRecords =
                    response.all_prescription || 0;

            }
            // =====================================================
            // TABLA MEDICAMENTOS ÚNICOS
            // =====================================================
            // =====================================================
            // TABLA MEDICAMENTOS ÚNICOS (Dentro de fetchTableData)
            // =====================================================
            else {
                rows = (response || []).map(
                    (data: any) => ({
                        // AGREGAR ESTA LÍNEA: La tabla necesita un ID único por fila
                        id: data.row_number_act || data.code || Math.random(),

                        code: data.code, // Usamos 'code' porque así viene de tu SQL nuevo

                        nameMedication: data.nameMedication && data.nameMedication !== 'null'
                            ? data.nameMedication
                            : 'Medicamento no identificado',

                        date: data.date,

                        alert: data.alert // Usamos 'alert' porque así viene de tu SQL nuevo
                    })
                );

                totalRecords = response[0]?.total_records || 0;
            }

            console.log(
                `[Kumpels-DEBUG] Datos finales enviados a la tabla:`,
                rows
            );

            setData({
                page,
                pageSize,
                rows,
                totalRecords
            });

        } catch (error) {

            console.error(
                `[Kumpels-DEBUG] Error crítico en fetchTableData:`,
                error
            );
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
