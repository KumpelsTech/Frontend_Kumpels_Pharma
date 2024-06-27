import React, { useState } from 'react';
import { AutoComplete } from 'primereact/autocomplete';
import { Dropdown } from 'primereact/dropdown';
import { CritSearch, DataPatientSearch } from '../interfaces/patientsInterface';
import { useFetch } from '../hooks/useFetch';
import { useUserContext } from '../hooks/contextProviderDetailsPatient';
import { useNavigate } from 'react-router-dom';

const SearchInput: React.FC = () => {
    const [criteria, setCriteria] = useState<string>('name');
    const [value, setValue] = useState<string>('');
    const [suggestions, setSuggestions] = useState<DataPatientSearch[]>([]);
    const { fetchData, loading } = useFetch<CritSearch, DataPatientSearch[]>();
    const { setUserId, setEpisodeId } = useUserContext();
    const navigate = useNavigate();

    const searchCriteriaOptions = [
        { label: 'Nombre', value: 'name' },
        { label: 'Historia clínica', value: 'hc' },
        { label: 'Cama', value: 'bed' },
        { label: 'Episodio', value: 'ep' },
    ];

    const handleSearch = async (event: { query: string }) => {
        try {
            const crit: CritSearch = { [criteria]: event.query };
            const fetchedResults = await fetchData('patients/search-patient', 'POST', undefined, crit);
            if (fetchedResults) {
                setSuggestions(fetchedResults);
            }
        } catch (error) {
            console.error('Error fetching results:', error);
        }
    };

    const handleSelect = (e: any) => {
        setUserId(e.value.uuid);
        setEpisodeId(e.value.code_episode_of_care);
        navigate('/details-patient');
    };

    const itemTemplate = (item: DataPatientSearch) => {
        return `${item.name} - Historia clínica: ${item.hc} - Cama: ${item.bed} - Episodio: ${item.ep}`;
    };

    return (
        <div style={{ width: '60%' }}>
            <div className='input__search'>
                <div className='input__search__content'>
                    <AutoComplete
                        className='input__text'
                        value={value}
                        suggestions={suggestions}
                        completeMethod={handleSearch}
                        field="name"
                        itemTemplate={itemTemplate}
                        onChange={(e) => setValue(e.value)}
                        onSelect={handleSelect}
                        placeholder="Search"
                    />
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