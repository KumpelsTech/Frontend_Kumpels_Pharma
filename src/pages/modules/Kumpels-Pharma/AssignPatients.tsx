import { useEffect, useState } from 'react';
import { MultiSelect } from 'primereact/multiselect';
import '../../../config/localeconfig';
import { assignPharmacist, SearchResponse } from '../../../interfaces/pharma/usersInterface';
import { CodeBody } from '../../../interfaces/pharma/componentsInterface';
import { useFetch } from '../../../hooks/useFetch';
import { AssignPatientsProps } from '../../../interfaces/patientsInterface';
import { locale } from 'primereact/api';


/**
 * Componente funcional para la asignación de farmacéuticos y que solo está disponible para superusuarios.
 * @param {AssignPatientsProps} props - Propiedades del componente.
 */
export const AssignPatients: React.FC<AssignPatientsProps> = ({ codeService }: AssignPatientsProps) => {
    locale('es');

    const [options, setOptions] = useState<any[]>([]);
    const [selectedOptions, setSelectedOptions] = useState<any[]>([]);
    const [loadingGl, setLoadingGl] = useState<boolean>(true);

    const { fetchData: fetchPharmacists } = useFetch<CodeBody, SearchResponse>();
    const { fetchData: assignPharmacistApi } = useFetch<assignPharmacist, {}>();

    useEffect(() => {
        const fetchPharmacistsData = async () => {
            setLoadingGl(true);
            const resp = await fetchPharmacists('pharmacist/get-pharmacists', 'POST', undefined, { uuid: codeService });

            if (resp) {
                const formattedOptions = resp.respFormat.map((item) => {
                    // 1. Verificamos si existe name, si no, ponemos un string vacío para que no explote
                    const fullName = item.name || '';

                    return {
                        // 2. Ahora sí, hacemos el split de forma segura
                        name: fullName.split(' - ')[0] || 'Sin nombre',
                        code: item.identification,
                        isSelected: item.code
                    };
                });

                setOptions(formattedOptions);
                setSelectedOptions(formattedOptions.filter(item => item.isSelected));
            }
            setLoadingGl(false);
        };
        fetchPharmacistsData();
    }, [codeService, fetchPharmacists]);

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
        <MultiSelect
            className='select__assign'
            style={{ width: '100%' }}
            value={selectedOptions}
            onChange={handleSelectionChange}
            options={options}
            optionLabel="name"
            filter
            placeholder={loadingGl ? "Cargando..." : "Asignar farmacéutico"}
            disabled={loadingGl}

            // --- CAMBIOS CLAVE AQUÍ ---
            // Ponemos un número alto para que siempre muestre los nombres y no el resumen "X items"
            maxSelectedLabels={3}
            // Esto define qué mostrar cuando superas el número de arriba (ej. "3 más...")
            selectedItemsLabel={'{0} seleccionados'}
        // Eliminamos maxSelectedLabels={0} que era lo que forzaba el texto genérico
        />
    );
};