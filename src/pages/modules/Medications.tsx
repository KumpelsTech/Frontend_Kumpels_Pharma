import { useState, useEffect } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { listPageFilter } from '../../interfaces/componentsInterface';
import { DataAllMedications, DataMedications, MedicationsUniquePrescription } from '../../interfaces/medicationInterface';
import { useUserContext } from '../../hooks/contextProviderDetailsPatient';
import TableGeneral from '../../components/TableGeneral';
import CustomFilter from '../../components/CustomFilter';

export const Medications = () => {
    const { episodeId } = useUserContext();
    const { fetchData, loading } = useFetch<listPageFilter, DataAllMedications>();
    const { fetchData: medicamentosFetch, loading: loadingMed } = useFetch<listPageFilter, MedicationsUniquePrescription[]>();
    const [filters, setFilters] = useState<any[]>([]);

    const initialTableState = {
        page: 0,
        pageSize: 5,
        rows: [],
        totalRecords: 0,
    };

    const [allMedicationsTable, setAllMedicationsTable] = useState(initialTableState);
    const [uniqueMedicationsTable, setUniqueMedicationsTable] = useState(initialTableState);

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

    const columnsFilter = [
        { field: 'date_start', headerName: 'Fecha inicial' },
        { field: 'date_end', headerName: 'Fecha final' },
        { field: 'medication_name', headerName: 'Nombre Médicamento' },
    ];

    const columnsUniqueMedications = [
        { field: 'code', headerName: 'Código medicamento' },
        { field: 'nameMedication', headerName: 'Nombre' },
        { field: 'atcMedication', headerName: 'Atc relacionado' },
    ];

    const fetchTableData = async (fetchFunc: any, endpoint: string, setData: any, page: number, pageSize: number, episodeId: string) => {
        try {
            let response;
            if (filters === undefined || filters.length === 0) {
                response = await fetchFunc(endpoint, 'POST', undefined, {
                    page: page + 1,
                    pageSize,
                    uuid: episodeId || ''
                });
            } else {
                response = await fetchFunc(endpoint, 'POST', undefined, {
                    page: page + 1,
                    pageSize,
                    filters,
                    uuid: episodeId || ''
                });
            }

            if (response) {
                const rows = endpoint.includes('get-all-prescription')
                    ? response.prescriptionsWithMedication.map((pres: DataMedications) => ({
                        id: pres.prescription.row_number,
                        name: pres.medication[0]?.medication_description || 'Sin identificación',
                        code: pres.medication[0]?.code || pres.prescription.unidentified_medication,
                        potency: pres.medication[0]?.concatenated_strength || 'Sin identificación',
                        amount: 0,
                        dose: pres.prescription.dose || '',
                        frecuency: pres.prescription.frecuency || '',
                        route: pres.prescription.route || '',
                        date: pres.prescription.date_start || '',
                        status: pres.prescription.status || false,
                        formDescription: pres.medication[0]?.form_description || ''
                    }))
                    : response.map((data: MedicationsUniquePrescription) => ({
                        code: data.medication_code,
                        nameMedication: data.name_format,
                        atcMedication: data.atc_format,
                    }));
                const totalRecords = endpoint.includes('get-all-prescription') ? response.all_prescription : parseInt(response[0].total_records);
                setData({ page, pageSize, rows, totalRecords });
            }
        } catch (error) {
            console.error(`Error fetching data from ${endpoint}:`, error);
        }
    };


    useEffect(() => {
        fetchTableData(fetchData, 'patients/medications/get-all-prescription', setAllMedicationsTable, allMedicationsTable.page, allMedicationsTable.pageSize, episodeId || '');
    }, [fetchData, allMedicationsTable.page, allMedicationsTable.pageSize, episodeId, filters]);

    useEffect(() => {
        fetchTableData(medicamentosFetch, 'patients/medications/get-all-medications-prescription', setUniqueMedicationsTable, uniqueMedicationsTable.page, uniqueMedicationsTable.pageSize, episodeId || '');
    }, [medicamentosFetch, uniqueMedicationsTable.page, uniqueMedicationsTable.pageSize, episodeId]);

    const onPageChange = (setTableData: any) => (e: any) => {
        setTableData((prevState: any) => ({
            ...prevState,
            page: e.first / e.rows,
            pageSize: e.rows,
        }));
    };


    const handleApplyFilters = (filtersGet: any[]) => {
        const transformedFilters = filtersGet.map((filter) => ({
            field: filter.field,
            value: filter.pattern === 'range' ? [filter.startValue, filter.endValue] : filter.value,
            pattern: filter.pattern,
            type: "string"
        }));
        setFilters(transformedFilters);
    };


    return (
        <section className='wrapper__table_medication' style={{ width: '100%' }}>
            <div className='wrapper__table_medication__content'>
                <div className='wrapper__table_medication__content__options'>
                    <span><b>Lista de prescripciones</b></span>
                    <CustomFilter columns={columnsFilter} onApplyFilters={handleApplyFilters} />
                </div>

                <TableGeneral
                    data={{ columns: columnsAllMedications, rows: allMedicationsTable.rows }}
                    first={allMedicationsTable.page * allMedicationsTable.pageSize}
                    rows={allMedicationsTable.pageSize}
                    totalRecords={allMedicationsTable.totalRecords}
                    onPageChange={onPageChange(setAllMedicationsTable)}
                    loading={loading}
                />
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
