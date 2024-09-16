import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tooltip } from 'primereact/tooltip';
import { Paginator, PaginatorCurrentPageReportOptions, PaginatorRowsPerPageDropdownOptions } from 'primereact/paginator';
import { Dropdown } from 'primereact/dropdown';
import { Skeleton } from 'primereact/skeleton';
import { TableGeneralProps } from '../../interfaces/pharma/componentsInterface';
import { Dialog } from 'primereact/dialog';
import useDebounce from '../../hooks/debounce';


/**
 * Componente TableGeneral
 * @param {TableGeneralProps} props - Props para el componente TableGeneral
 */
export const TableGeneral: React.FC<TableGeneralProps> = ({ data, first, rows, totalRecords, onPageChange, loading, onChangeAmount }: TableGeneralProps) => {

    const [visible, setVisible] = useState(false);
    const [nameMedication, setNameMedication] = useState<string | undefined>();
    const [descriptionMedication, setDescriptionMedication] = useState<string | undefined>();

    // Versión con debounce del manejador onPageChange
    const debouncedOnPageChange = useDebounce(onPageChange, 100);

    const debouncedOnChangeAmount = useDebounce(onChangeAmount, 600);

    // Configuración del template para el Paginator
    const template2 = {
        layout: 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown CurrentPageReport',
        RowsPerPageDropdown: (options: PaginatorRowsPerPageDropdownOptions) => {
            const dropdownOptions = [
                { label: 5, value: 5 },
                { label: 10, value: 10 },
                { label: 20, value: 20 },
                { label: 100, value: 100 }
            ];

            return (
                <React.Fragment>
                    <span className="mx-1" style={{ color: '#333', userSelect: 'none' }}>
                        Items por página:{' '}
                    </span>
                    <Dropdown value={options.value} options={dropdownOptions} onChange={options.onChange} />
                </React.Fragment>
            );
        },
        CurrentPageReport: (options: PaginatorCurrentPageReportOptions) => {
            return (
                <span style={{ color: '#333', userSelect: 'none', width: '120px', textAlign: 'center' }}>
                    {options.first} - {options.last} de {options.totalRecords}
                </span>
            );
        },
        FirstPageLink: () => (
            <button
                type="button"
                style={{ color: '#333', margin: '0px 10px 0px 10px' }}
                onClick={() => debouncedOnPageChange({ first: 0, rows })}
                disabled={first === 0}
                className="p-paginator-first p-paginator-element p-link"
            >
                <i className="fa-solid fa-angles-left"></i>
            </button>
        ),
        LastPageLink: () => (
            <button
                style={{ color: '#333', margin: '0px 10px 0px 10px' }}
                type="button"
                onClick={() => {
                    const totalPages = Math.ceil(totalRecords / rows);
                    const newFirst = (totalPages - 1) * rows;
                    debouncedOnPageChange({ first: newFirst, rows });
                }}
                disabled={first >= totalRecords - rows}
                className="p-paginator-last p-paginator-element p-link"
            >
                <i className="fa-solid fa-angles-right"></i>
            </button>
        )
    };

    /**
     * Template para renderizar la columna de nombre en la tabla
     * @param {any} rowData - Datos para la fila actual
     * @returns {JSX.Element} - JSX para renderizar la columna
     */
    const nameBodyTemplate = (rowData: any): JSX.Element => {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', width: '20px', maxHeight: '60px' }}>
                <a onClick={() => {
                    setNameMedication(rowData.name);
                    setDescriptionMedication(rowData.formDescription);
                    setVisible(true);
                }} style={{ cursor: 'pointer' }}><strong>{rowData.name}</strong></a>
            </div>
        );
    };


    /**
    * Template para renderizar la columna de estado en la tabla
    * @param {any} rowData - Datos para la fila actual
    * @returns {JSX.Element} - JSX para renderizar la columna
    */
    const nameBodyTemplateStatus = (rowData: any): JSX.Element => {
        return (
            <div style={{ marginLeft: '20px', width: '10px', borderRadius: '50%', height: '10px', backgroundColor: rowData.status === true ? '#48C140' : '#C10000' }}>
            </div>
        );
    };


    /**
     * Template para renderizar la columna de cantidad en la tabla
     * @param {any} rowData - Datos para la fila actual
     * @returns {JSX.Element} - JSX para renderizar la columna
     */
    const nameBodyTemplateAmount = (rowData: any): JSX.Element => {

        const [amount, setAmount] = useState<string>(rowData.amount.toString());

        const handleAmountChange = (val: any) => {

            const value = val.target.value;

            // Reemplazar comas por puntos para asegurar formato decimal con punto flotante
            const normalizedValue = value.replace(',', '.');

            // Validar y actualizar el estado solo si es un número válido
            if (/^-?\d*\.?\d*$/.test(normalizedValue)) {

                const MAX_AMOUNT = 100000;

                if (!val.target.value) {
                    setAmount('');
                }

                if (parseFloat(normalizedValue) <= MAX_AMOUNT) {

                    setAmount(normalizedValue);

                    if (onChangeAmount) {
                        if (!val.target.value) {

                            val.target.value = '0';
                        }
                        debouncedOnChangeAmount({ index: val.target.id, value: val.target.value })
                    }
                }
            }
        };

        return (
            <input
                id={rowData.code_pres}
                type="text" // Usar tipo texto para permitir el punto como separador decimal
                value={amount}
                onChange={(e) => handleAmountChange(e)}
                autoComplete="off"
                style={{
                    width: '100%',
                    textAlign: 'right',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    outline: 'none'
                }}
            />
        );
    };

    /**
    * Template para renderizar la columna de alertas en la tabla
    * @param {any} rowData - Datos para la fila actual
    * @returns {JSX.Element} - JSX para renderizar la columna
    */
    const alertBodyTemplate = (rowData: any): JSX.Element => {
        let color;
        if (parseInt(rowData.alert) <= 1) {
            color = '#01A427'; // Verde para alertas bajas
        } else if (parseInt(rowData.alert) > 1 && parseInt(rowData.alert) < 9) {
            color = '#FFC728';
        } else {
            color = '#E13939';
        }
        return (
            <div style={{ fontSize: '.8rem', fontWeight: '600', color: '#fff', padding: '4px', width: '25px', height: '25px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginLeft: '20px', borderRadius: '50%', backgroundColor: color }}>{rowData.alert}</div>
        );
    };

    // Configuración de las columnas
    const columns = data.columns.map((col, index) => (

        <Column
            key={index}
            field={col.field}
            header={col.headerName}
            body={col.field === 'name' ? nameBodyTemplate :
                col.field === 'amount' ? nameBodyTemplateAmount :
                    col.field === 'status' ? nameBodyTemplateStatus :
                        col.field === 'alert' ? alertBodyTemplate : undefined}
            style={col.field === 'amount' ? { width: 'auto', borderRight: '1px solid #ccc' } : { width: 'auto' }}
        />
    ));
    return (
        <div className="card">
            {/* Diálogo de detalles de medicación */}
            <Dialog header={nameMedication} visible={visible} style={{ width: '50vw' }} onHide={() => setVisible(false)}>
                <p className="m-0">
                    {descriptionMedication}
                </p>
            </Dialog>

            {/* Tooltip para botones de exportación */}
            <Tooltip target=".export-buttons>button" position="bottom" />

            {/* Renderizado condicional basado en el estado de carga */}
            {loading ? (
                <div className="p-datatable p-component">
                    <div className="p-datatable-wrapper">
                        <table className="p-datatable-table" role="grid">
                            <thead className="p-datatable-thead">
                                <tr role="row">
                                    {data.columns.map((_, index) => (
                                        <th key={index} role="columnheader" className="p-sortable-column">
                                            <Skeleton width="100%" height="1rem" />
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="p-datatable-tbody">
                                {Array.from({ length: rows }).map((_, rowIndex) => (
                                    <tr key={rowIndex} role="row" className="p-selectable-row">
                                        {data.columns.map((col, colIndex) => (
                                            <td
                                                key={colIndex}
                                                role="cell"
                                                style={col.field === 'amount' ? { borderRight: '1px solid #ddd' } : {}}
                                            >
                                                <Skeleton width="100%" height="1rem" />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                // Renderizar la tabla de datos cuando no está cargando
                <DataTable value={data.rows} resizableColumns paginator={false} tableStyle={{ width: '100%' }}>
                    {columns}
                </DataTable>
            )}

            {/* Componente Paginator */}
            {!loading && (
                <Paginator template={template2} first={first} rows={rows} totalRecords={totalRecords} onPageChange={debouncedOnPageChange} className="justify-content-end" />
            )}
        </div>
    );
}

export default TableGeneral;
