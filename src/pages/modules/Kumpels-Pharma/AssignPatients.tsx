import { useEffect, useState } from 'react';
import { MultiSelect } from 'primereact/multiselect';
import '../../../config/localeconfig';
import { assignPharmacist, SearchResponse } from '../../../interfaces/pharma/usersInterface';
import { CodeBody } from '../../../interfaces/pharma/componentsInterface';
import { useFetch } from '../../../hooks/UseFetch';
import { AssignPatientsProps } from '../../../interfaces/patientsInterface';
import { locale } from 'primereact/api';


/**
 * Componente funcional para la asignación de farmacéuticos y que solo está disponible para superusuarios.
 * @param {AssignPatientsProps} props - Propiedades del componente.
 */
export const AssignPatients: React.FC<AssignPatientsProps> = ({ codeService }: AssignPatientsProps) => {
    // Configura la localización en español para el componente MultiSelect.
    locale('es');

    const [options, setOptions] = useState<any[]>([]);
    const [selectedOptions, setSelectedOptions] = useState<any[]>([]);
    const [loadingGl, setLoadingGl] = useState<boolean>(true);

    const { fetchData: fetchPharmacists } = useFetch<CodeBody, SearchResponse>();
    const { fetchData: assignPharmacistApi } = useFetch<assignPharmacist, {}>();

    useEffect(() => {
        /**
         * Hook para obtener la lista de farmacéuticos disponibles.
         * Realiza una llamada a la API para obtener los farmacéuticos asociados al código de episodio.
         */
        const fetchPharmacistsData = async () => {
            setLoadingGl(true);
            const resp = await fetchPharmacists('pharmacist/get-pharmacists', 'POST', undefined, { uuid: codeService });
            if (resp) {
                const formattedOptions = resp.respFormat.map((item) => ({
                    name: item.name,
                    code: item.identification,
                    isSelected: item.code
                }));
                setOptions(formattedOptions);
                setSelectedOptions(formattedOptions.filter(item => item.isSelected));
            }
            setLoadingGl(false);
        };
        fetchPharmacistsData();
    }, [codeService, fetchPharmacists]);

    /**
     * Maneja el cambio de selección de farmacéuticos.
     * @param {any} e - Evento de cambio que contiene los nuevos valores seleccionados.
     */
    const handleSelectionChange = async (e: any) => {
        const changedOption = options.find(option => selectedOptions.includes(option) !== e.value.includes(option));

        if (changedOption) {
            setLoadingGl(true);
            const { code } = changedOption;
            const isSelected = e.value.includes(changedOption);

            const resp = await assignPharmacistApi('pharmacist/assign-pharmacists', 'PATCH', undefined, { codeService: codeService, codeUser: code, status: isSelected });

            if (resp) {
                setSelectedOptions(e.value);
            }
            setLoadingGl(false);
        }
    };

    return (
        <MultiSelect className='select__assign'
            style={{ width: '100%' }}
            value={selectedOptions}
            onChange={handleSelectionChange}
            maxSelectedLabels={0}
            options={options}
            optionLabel="name"
            filter
            placeholder={loadingGl ? "Cargando..." : "Asignar farmacéutico"}
            disabled={loadingGl}
        />
    );
};