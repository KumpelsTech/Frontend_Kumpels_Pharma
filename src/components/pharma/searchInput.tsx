import React, { useState } from 'react';
import { AutoComplete } from 'primereact/autocomplete';
import { Dropdown } from 'primereact/dropdown';
import { CritSearch, DataPatientSearch } from '../../interfaces/patientsInterface';
import { useFetch } from '../../hooks/useFetch';
import { useUserContext } from '../../hooks/contextProviderDetailsPatient';
import { useNavigate } from 'react-router-dom';
import useDebounce from '../../hooks/debounce';

/**
 * Componente de entrada de búsqueda con autocompletado y filtro por criterios.
 */
const SearchInput: React.FC = () => {
    const [criteria, setCriteria] = useState<string>('name');
    const [value, setValue] = useState<string>('');
    const [suggestions, setSuggestions] = useState<DataPatientSearch[]>([]);
    const { fetchData, loading: _ } = useFetch<CritSearch, DataPatientSearch[]>(); // Hook personalizado para realizar fetch
    const { setUserId, setEpisodeId } = useUserContext(); // Contexto personalizado para el usuario actual
    const navigate = useNavigate();

    // Opciones de criterios de búsqueda
    const searchCriteriaOptions = [
        { label: 'Nombre', value: 'name' },
        { label: 'Historia clínica', value: 'hc' },
        { label: 'Cama', value: 'bed' },
        { label: 'Episodio', value: 'ep' },
    ];

    // Función de búsqueda con debounce
    const debouncedHandleSearch = useDebounce(async (query: string) => {
        try {
            const crit: CritSearch = { [criteria]: query };
            const fetchedResults = await fetchData('patients/search-patient', 'POST', undefined, crit);
            if (fetchedResults) {
                setSuggestions(fetchedResults);
            }
        } catch (error) {
            console.error('Error fetching results:', error);
        }
    }, 300); // Tiempo de debounce de 300ms

    // Manejador de selección de paciente
    const handleSelect = (e: any) => {
        setUserId(e.value.uuid);
        setEpisodeId(e.value.code_episode_of_care);
        navigate('/details-patient');
    };

    // Plantilla para mostrar cada sugerencia
    const itemTemplate = (item: DataPatientSearch) => {
        return `${item.name} - Historia clínica: ${item.hc} - Cama: ${item.bed} - Episodio: ${item.ep}`;
    };

    return (
        <div style={{ width: '60%' }}>
            <div className='input__search'>
                <div className='input__search__content'>
                    {/* Componente Autocomplete de PrimeReact */}
                    <AutoComplete
                        className='input__text'
                        value={value}
                        suggestions={suggestions}
                        completeMethod={(event) => debouncedHandleSearch(event.query)} // Uso de la función debounced
                        field="name"
                        itemTemplate={itemTemplate}
                        onChange={(e) => setValue(e.value)}
                        onSelect={handleSelect}
                        placeholder="Search"
                    />
                    {/* Componente Dropdown de PrimeReact */}
                    <Dropdown
                        value={criteria}
                        options={searchCriteriaOptions}
                        onChange={(e) => setCriteria(e.value)}
                        placeholder="Select criteria"
                        optionLabel="label"
                        className="select__text"
                    />
                    <p className="btn-search"><i className="fa-solid fa-magnifying-glass"></i></p>
                </div>
            </div>
        </div>
    );
};

export default SearchInput;
