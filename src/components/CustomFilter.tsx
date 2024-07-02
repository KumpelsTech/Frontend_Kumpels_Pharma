import React, { useState } from 'react';
import { DynamicFiltersProps, Filter } from '../interfaces/componentsInterface';
import { isDateField, isCheckboxField, formatDate, getAvailableColumns } from '../validators/filtersValidators';
import Alert from '@mui/material/Alert';

/**
 * Componente dinámico para gestionar filtros de datos.
 * 
 * @param {DynamicFiltersProps} props Propiedades del componente DynamicFilters.
 * @param {Array<Object>} props.columns Columnas disponibles para aplicar filtros.
 * @param {(filters: Filter[]) => void} props.onApplyFilters Función llamada al aplicar filtros.
 * @param {() => void} props.onExportData Función llamada al exportar datos.
 * @returns {JSX.Element} Componente de filtros dinámicos.
 */
const DynamicFilters: React.FC<DynamicFiltersProps> = ({ columns, onApplyFilters, onExportData }: DynamicFiltersProps): JSX.Element => {

    const [filters, setFilters] = useState<Filter[]>([]);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);
    const [alertOpen, setAlertOpen] = useState<boolean>();

    // Tipos de filtros disponibles
    const filterTypes = [
        { value: 'contain', label: 'Contiene' },
        { value: 'equals', label: 'Igual' },
        { value: 'range', label: 'Rango' }
    ];

    /**
     * Agrega un filtro nuevo a la lista de filtros.
     */
    const handleAddFilter = () => {
        setFilters([...filters, { field: '', pattern: 'contain', value: '' }]);
    };

    /**
     * Elimina un filtro de la lista de filtros.
     * 
     * @param {number} index Índice del filtro a eliminar.
     */
    const handleRemoveFilter = (index: number) => {
        setFilters(filters.filter((_, i) => i !== index));
    };

    /**
     * Maneja el cambio en un filtro específico.
     * 
     * @param {number} index Índice del filtro que está siendo modificado.
     * @param {keyof Filter} key Clave del filtro que está siendo modificada.
     * @param {any} value Nuevo valor para el filtro.
     */
    const handleFilterChange = (index: number, key: keyof Filter, value: any) => {
        const newFilters = [...filters];

        // Gestiona el cambio cuando el tipo de filtro es 'range'
        if (key === 'pattern' && value === 'range') {
            newFilters[index] = { ...newFilters[index], pattern: 'range', startValue: '', endValue: '' };
        } else if (key === 'pattern' && value !== 'range') {
            delete newFilters[index].startValue;
            delete newFilters[index].endValue;
        }

        // Gestiona el cambio cuando la clave es 'field'
        if (key === 'field') {
            newFilters[index] = { ...newFilters[index], [key]: value, pattern: 'contain', value: '' };
        } else {
            newFilters[index][key] = value;
        }

        setFilters(newFilters);
    };

    /**
     * Aplica los filtros actuales.
     */
    const handleApplyFilters = () => {
        if (filters.some(filter => filter.field === '')) {
            setAlertOpen(true);
            return;
        }

        if (filters.some(filters => filters.value === '' || filters.value === undefined || filters.value === null)) {
            setAlertOpen(true);
            return;
        }

        const formattedFilters = filters.map(filter => ({
            ...filter,
            startValue: filter.startValue ? formatDate(filter.startValue) : undefined,
            endValue: filter.endValue ? formatDate(filter.endValue) : undefined,
            value: isDateField(filter.field) && filter.pattern !== 'range' ? formatDate(filter.value) : filter.value
        }));

        onApplyFilters(formattedFilters);
        setAlertOpen(false);
    };

    /**
     * Maneja el cambio en el rango de fechas de un filtro.
     * 
     * @param {number} index Índice del filtro que está siendo modificado.
     * @param {'startValue' | 'endValue'} key Clave del valor inicial o final del rango.
     * @param {string} value Nuevo valor para el rango de fechas.
     */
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

    /**
     * Alterna la visibilidad del menú de filtros.
     */
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    /**
     * Cierra la alerta de error.
     */
    const handleCloseAlert = () => {
        setAlertOpen(false);
    };

    return (
        <div className="dynamic-filters">
            {/* Botones para activar menú de filtros y exportar datos */}
            <button className="filter-button" onClick={toggleMenu}>
                <i className="fa-solid fa-filter"></i>
            </button>
            <button className="filter-button-export" onClick={onExportData}>
                <i className="fa-solid fa-file-arrow-down"></i>
            </button>

            {menuOpen && (
                // Menú de filtros
                <div className="filter-menu">
                    <div className="filter-header">
                        <span>Filtros</span>
                        <button className="close-button" onClick={toggleMenu}>
                            <i className="fa-solid fa-times"></i>
                        </button>
                    </div>
                    <br />
                    {/* Alerta de error si no se han seleccionado campos */}
                    {alertOpen && (
                        <>
                            <Alert severity="error" onClose={handleCloseAlert}>
                                Seleccione un campo para el filtro y añada un valor antes de aplicar
                            </Alert>
                            <br />
                        </>
                    )}
                    {/* Lista de filtros */}
                    {filters.map((filter, index) => (
                        <div key={index} className="filter-item">
                            {/* Selección del campo para aplicar el filtro */}
                            <select
                                value={filter.field}
                                onChange={(e) => handleFilterChange(index, 'field', e.target.value)}
                                className="filter-select"
                            >
                                <option value="">Seleccione campo</option>
                                {/* Opciones disponibles basadas en las columnas y filtros actuales */}
                                {getAvailableColumns(columns, filters.map(f => f.field), filter.field).map(col => (
                                    <option key={col.field} value={col.field}>{col.headerName}</option>
                                ))}
                            </select>
                            {/* Selección del tipo de filtro */}
                            <select
                                value={filter.pattern}
                                onChange={(e) => handleFilterChange(index, 'pattern', e.target.value as Filter['pattern'])}
                                className="filter-select"
                                disabled={isCheckboxField(filter.field)}
                            >
                                {/* Opciones de tipo de filtro */}
                                {filterTypes.map(type => (
                                    <option key={type.value} value={type.value} disabled={!isDateField(filter.field) && type.value === 'range'}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                            {/* Campo de entrada de valor o checkbox según el tipo de filtro */}
                            {isCheckboxField(filter.field) ? (
                                <input
                                    type="checkbox"
                                    checked={filter.value === 'true'}
                                    onChange={(e) => handleFilterChange(index, 'value', e.target.checked ? 'true' : 'false')}
                                />
                            ) : isDateField(filter.field) ? (
                                // Campo de fecha
                                filter.pattern === 'range' ? (
                                    // Rango de fechas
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
                                    // Fecha única
                                    <input
                                        type="date"
                                        value={filter.value}
                                        onChange={(e) => handleFilterChange(index, 'value', e.target.value)}
                                        className="filter-input"
                                    />
                                )
                            ) : (
                                // Campo de texto
                                <input
                                    type="text"
                                    value={filter.value}
                                    onChange={(e) => handleFilterChange(index, 'value', e.target.value)}
                                    placeholder="Valor"
                                    className="filter-input"
                                />
                            )}
                            {/* Botón para remover filtro */}
                            <button onClick={() => handleRemoveFilter(index)} className="remove-button">
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    ))}
                    <br />
                    {/* Acciones de los filtros */}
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
