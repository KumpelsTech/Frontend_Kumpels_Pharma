import React, { useState } from 'react';

interface Column {
    field: string;
    headerName: string;
}

interface Filter {
    field: string;
    pattern: 'contain' | 'equals' | 'range';
    value: string;
    startValue?: string;
    endValue?: string;
    type?: string;
}

interface DynamicFiltersProps {
    columns: Column[];
    onApplyFilters: (filters: Filter[]) => void;
}

const DynamicFilters: React.FC<DynamicFiltersProps> = ({ columns, onApplyFilters }) => {
    const [filters, setFilters] = useState<Filter[]>([{ field: '', pattern: 'contain', value: '' }]);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    const filterTypes = [
        { value: 'contain', label: 'Contiene' },
        { value: 'equals', label: 'Igual' },
        { value: 'range', label: 'Rango' }
    ];

    const handleAddFilter = () => {
        setFilters([...filters, { field: '', pattern: 'contain', value: '' }]);
    };

    const handleRemoveFilter = (index: number) => {
        setFilters(filters.filter((_, i) => i !== index));
    };

    const handleFilterChange = (index: number, key: keyof Filter, value: any) => {
        const newFilters = [...filters];
        if (key === 'pattern' && value === 'range') {
            newFilters[index] = { ...newFilters[index], pattern: 'range', startValue: '', endValue: '' };
        } else if (key === 'pattern' && value !== 'range') {
            delete newFilters[index].startValue;
            delete newFilters[index].endValue;
        }
        if (key === 'field') {
            newFilters[index] = { ...newFilters[index], [key]: value, pattern: 'contain', value: '' };
        } else {
            newFilters[index][key] = value;
        }
        setFilters(newFilters);
    };

    const handleDateRangeChange = (index: number, key: 'startValue' | 'endValue', value: string) => {
        const newFilters = [...filters];
        if (key === 'startValue' && newFilters[index].endValue && new Date(value) > new Date(newFilters[index].endValue!)) {
            newFilters[index].endValue = value;
        } else if (key === 'endValue' && newFilters[index].startValue && new Date(value) < new Date(newFilters[index].startValue!)) {
            newFilters[index].startValue = value;
        }
        newFilters[index][key] = value;
        setFilters(newFilters);
    };

    const handleApplyFilters = () => {
        const formattedFilters = filters.map(filter => ({
            ...filter,
            startValue: filter.startValue ? formatDate(filter.startValue) : undefined,
            endValue: filter.endValue ? formatDate(filter.endValue) : undefined,
            value: isDateField(filter.field) && filter.pattern !== 'range' ? formatDate(filter.value) : filter.value
        }));
        onApplyFilters(formattedFilters);
    };

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const getAvailableColumns = (currentField: string) => {
        const selectedFields = filters.map(filter => filter.field);
        return columns.filter(column => !selectedFields.includes(column.field) || column.field === currentField);
    };

    const isDateField = (field: string) => {
        return field === 'period_start' || field === 'period_end' || field === 'date_start' || field === 'date_end';;
    };

    const isCheckboxField = (field: string) => {
        return field === 'active';
    };

    const formatDate = (date: string) => {
        const [year, month, day] = date.split('-');
        return `${day}-${month}-${year}`;
    };

    return (
        <div className="dynamic-filters">
            <button className="filter-button" onClick={toggleMenu}>
                <i className="fa-solid fa-filter"></i>
            </button>
            <button className="filter-button-export" onClick={toggleMenu}>
                <i className="fa-solid fa-file-csv"></i>
            </button>
            {menuOpen && (
                <div className="filter-menu">
                    <div className="filter-header">
                        <span>Filtros</span>
                        <button className="close-button" onClick={toggleMenu}>
                            <i className="fa-solid fa-times"></i>
                        </button>
                    </div>
                    <br />
                    {filters.map((filter, index) => (
                        <div key={index} className="filter-item">
                            <select
                                value={filter.field}
                                onChange={(e) => handleFilterChange(index, 'field', e.target.value)}
                                className="filter-select"
                            >
                                <option value="">Seleccione campo</option>
                                {getAvailableColumns(filter.field).map(col => (
                                    <option key={col.field} value={col.field}>{col.headerName}</option>
                                ))}
                            </select>
                            <select
                                value={filter.pattern}
                                onChange={(e) => handleFilterChange(index, 'pattern', e.target.value as Filter['pattern'])}
                                className="filter-select"
                                disabled={isCheckboxField(filter.field)}
                            >
                                {filterTypes.map(type => (
                                    <option key={type.value} value={type.value} disabled={!isDateField(filter.field) && type.value === 'range'}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                            {isCheckboxField(filter.field) ? (
                                <input
                                    type="checkbox"
                                    checked={filter.value === 'true'}
                                    onChange={(e) => handleFilterChange(index, 'value', e.target.checked ? 'true' : 'false')}
                                />
                            ) : isDateField(filter.field) ? (
                                filter.pattern === 'range' ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <input
                                            type="date"
                                            value={filter.startValue}
                                            onChange={(e) => handleDateRangeChange(index, 'startValue', e.target.value)}
                                            placeholder="Valor inicial"
                                            className="filter-input"
                                        />
                                        <input
                                            type="date"
                                            value={filter.endValue}
                                            onChange={(e) => handleDateRangeChange(index, 'endValue', e.target.value)}
                                            placeholder="Valor final"
                                            className="filter-input"
                                        />
                                    </div>
                                ) : (
                                    <input
                                        type="date"
                                        value={filter.value}
                                        onChange={(e) => handleFilterChange(index, 'value', e.target.value)}
                                        className="filter-input"
                                    />
                                )
                            ) : (
                                <input
                                    type="text"
                                    value={filter.value}
                                    onChange={(e) => handleFilterChange(index, 'value', e.target.value)}
                                    placeholder="Valor"
                                    className="filter-input"
                                />
                            )}
                            <button onClick={() => handleRemoveFilter(index)} className="remove-button">
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    ))}
                    <br />
                    <div className="filter-actions">
                        <button onClick={handleAddFilter} className="action-button">Agregar Filtro</button>
                        <button onClick={handleApplyFilters} className="action-button apply-button">Aplicar Filtros</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DynamicFilters;
