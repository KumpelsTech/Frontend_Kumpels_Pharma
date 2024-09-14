import React, { useState } from 'react';
import { DynamicFiltersProps, Filter } from '../../interfaces/pharma/componentsInterface';
import { isDateField, isCheckboxField, getAvailableColumns, isCustomAlertField } from '../../validators/filtersValidators';
import Alert from '@mui/material/Alert';

const DynamicFilters: React.FC<DynamicFiltersProps> = ({ columns, onApplyFilters, onExportData }: DynamicFiltersProps): JSX.Element => {

    const [filters, setFilters] = useState<Filter[]>([]);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);
    const [alertOpen, setAlertOpen] = useState<boolean>(false);
    const [selectedButtons, setSelectedButtons] = useState<number>(0);

    const filterTypes = [
        { value: 'contain', label: 'Contiene' },
        { value: 'equals', label: 'Igual' },
        { value: 'range', label: 'Rango' }
    ];

    const handleAddFilter = () => {
        setFilters([...filters, { field: '', pattern: '', value: '', type: 'string' }]);
    };

    const handleRemoveFilter = (index: number) => {
        setFilters(filters.filter((_, i) => i !== index));
    };

    const handleFilterChange = (index: number, key: keyof Filter, value: string, type: string) => {

        const newFilters: Filter[] = [...filters];

        if (key === 'pattern' && value === 'range') {
            newFilters[index] = { ...newFilters[index], pattern: 'range', startValue: '', endValue: '' };
        }
        else if (key === 'pattern' && value !== 'range') {
            delete newFilters[index].startValue;
            delete newFilters[index].endValue;
        }

        if (key === 'field') {
            if (value === 'alerts') {
                newFilters[index] = { ...newFilters[index], [key]: value, pattern: 'custom', value: '', type: type ? type : '' };
            } if (value === 'active') {
                newFilters[index] = { ...newFilters[index], [key]: value, pattern: 'equals', value: 'false', type: type ? type : '' };
            } else if (value === 'iactive') {
                newFilters[index] = { ...newFilters[index], [key]: 'iactive', pattern: 'equals', value: 'true', type: type ? type : '' };
            }
            else {
                newFilters[index] = { ...newFilters[index], [key]: value, pattern: 'equals', value: '', type: type ? type : '' };
            }

        } else {
            if (value) {
                newFilters[index][key] = value as never;
            }
        }

        setFilters(newFilters);
    };

    const handleColorButtonClick = (index: number, color: number) => {
        const newFilters = [...filters];

        switch (color) {
            case 1:
                newFilters[index].operator = '>=';
                newFilters[index].value = 10;
                newFilters[index].second_operator = undefined;
                setSelectedButtons(1);
                break;
            case 2:
                newFilters[index].operator = '>';
                newFilters[index].startValue = 1;
                newFilters[index].second_operator = '<=';
                newFilters[index].endValue = 9;
                setSelectedButtons(2);
                break;
            case 3:
                newFilters[index].operator = '<=';
                newFilters[index].value = 1;
                newFilters[index].second_operator = undefined;
                setSelectedButtons(3);
                break;
            default:
                break;
        }
        newFilters[index].type = 'number';
        setFilters(newFilters);
    };

    const handleApplyFilters = () => {

        const isFieldEmpty = filters.some(filter => filter.field === '');
        if (isFieldEmpty) {
            setAlertOpen(true);
            return;
        }


        const isInvalidFilter = (filt: Filter) => {

            const isValueEmpty = (val: any) => val === '' || val === undefined || val === null;

            if (filt.field === 'active') return false;

            if (filt.pattern === 'range') {
                return isValueEmpty(filt.startValue) || isValueEmpty(filt.endValue);
            }

            if (filt.pattern === 'custom') {
                if (filt.second_operator === undefined) {

                    return isValueEmpty(filt.value);

                } else {

                    return isValueEmpty(filt.startValue) || isValueEmpty(filt.endValue);
                }
            }

            return isValueEmpty(filt.value);
        };

        if (filters.some(isInvalidFilter)) {
            setAlertOpen(true);
            return;
        }

        const formattedFilters = filters.map(filter => ({
            ...filter,
            field: filter.field === 'iactive' ? 'active' : filter.field,
            startValue: filter.type === 'date' ? formatDate(filter.startValue) : filter.startValue,
            endValue: filter.type === 'date' ? formatDate(filter.endValue) : filter.endValue,
            value: isDateField(filter.field) && filter.pattern !== 'range' ? formatDate(filter.value) : filter.value
        }));

        onApplyFilters(formattedFilters);
        setAlertOpen(false);
    };

    const formatDate = (value: any) => typeof value === 'string' ? value : '';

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

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const handleCloseAlert = () => {
        setAlertOpen(false);
    };

    return (
        <div className="dynamic-filters">
            <button className="filter-button" onClick={toggleMenu}>
                <i className="fa-solid fa-filter"></i>
            </button>
            <button className="filter-button-export" onClick={onExportData}>
                <i className="fa-solid fa-file-arrow-down"></i>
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
                    {alertOpen && (
                        <>
                            <Alert severity="error" onClose={handleCloseAlert}>
                                Seleccione un campo para el filtro y añada un valor antes de aplicar
                            </Alert>
                            <br />
                        </>
                    )}
                    {filters.map((filter, index) => (
                        <div key={index} className="filter-item">

                            <select
                                value={filter.field}
                                onChange={(e) => {
                                    const selectedOption = e.target.options[e.target.selectedIndex];
                                    const dataTypeAttr = selectedOption.getAttribute('data-type-attr');
                                    handleFilterChange(index, 'field', e.target.value, dataTypeAttr !== null ? dataTypeAttr : '');
                                }}
                                className="filter-select"
                            >
                                <option value="">Seleccione un campo</option>
                                {getAvailableColumns(columns, filters.map(f => f.field), filter.field).map(col => (
                                    <option data-type-attr={col.type} key={col.field} value={col.field}>{col.headerName}</option>
                                ))}
                            </select>

                            {isCheckboxField(filter.type ? filter.type : '') ? <></> : <select
                                value={filter.pattern}
                                onChange={(e) => { handleFilterChange(index, 'pattern', e.target.value as Filter['pattern'], '') }}
                                className="filter-select"
                                disabled={isCheckboxField(filter.type ? filter.type : '') || isCustomAlertField(filter.field)}
                            >
                                {filterTypes.map(type => (
                                    <option key={type.value} value={type.value} disabled={(!isDateField(filter.type ? filter.type : '') && type.value === 'range') || (isDateField(filter.type ? filter.type : '') && type.value === 'contain')}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>}

                            {isCheckboxField(filter.type ? filter.type : '') ? (
                                <></>
                            ) : isCustomAlertField(filter.field) ? (
                                <div>
                                    <button
                                        style={{ backgroundColor: '#E13939', width: '20px', height: '20px', marginRight: '5px', borderRadius: '10px', marginLeft: '10px', border: selectedButtons === 1 ? '2px solid #940000' : 'none' }}
                                        onClick={() => handleColorButtonClick(index, 1)}
                                    />
                                    <button
                                        style={{ backgroundColor: '#FFDA44', width: '20px', height: '20px', marginRight: '5px', borderRadius: '10px', border: selectedButtons === 2 ? '2px solid #FFC728' : 'none' }}
                                        onClick={() => handleColorButtonClick(index, 2)}
                                    />
                                    <button
                                        style={{ backgroundColor: '#48C140', width: '20px', height: '20px', borderRadius: '10px', marginRight: '10px', border: selectedButtons === 3 ? '2px solid #01A427' : 'none' }}
                                        onClick={() => handleColorButtonClick(index, 3)}
                                    />
                                </div>
                            ) : isDateField(filter.type ? filter.type : '') ? (
                                filter.pattern === 'range' ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <input
                                            type="date"
                                            value={filter.startValue}
                                            onChange={(e) => handleDateRangeChange(index, 'startValue', e.target.value)}
                                            placeholder="Valor inicial"
                                            className="filter-input"
                                            pattern="\d{4}-\d{2}-\d{2}"
                                        />
                                        <input
                                            type="date"
                                            value={filter.endValue}
                                            onChange={(e) => handleDateRangeChange(index, 'endValue', e.target.value)}
                                            placeholder="Valor final"
                                            className="filter-input"
                                            pattern="\d{4}-\d{2}-\d{2}"
                                        />
                                    </div>
                                ) : (
                                    <input
                                        type="date"
                                        value={filter.value.toString() || ''}
                                        onChange={(e) => handleFilterChange(index, 'value', e.target.value, '')}
                                        className="filter-input"
                                    />
                                )
                            ) : (
                                <input
                                    type="text"
                                    onChange={(e) => handleFilterChange(index, 'value', e.target.value, '')}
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
