import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tooltip } from 'primereact/tooltip';
import { Paginator, PaginatorCurrentPageReportOptions, PaginatorRowsPerPageDropdownOptions } from 'primereact/paginator';
import { Dropdown } from 'primereact/dropdown';
import { Skeleton } from 'primereact/skeleton';
import { TableDefinitionGeneral } from '../interfaces/componentsInterface';
import { Dialog } from 'primereact/dialog';
import useDebounce from '../hooks/debounse';

interface MedicationsProps {
    data: TableDefinitionGeneral;
    first: number;
    rows: number;
    totalRecords: number;
    onPageChange: (e: { first: number, rows: number }) => void;
    loading: boolean;
}

export const TableGeneral: React.FC<MedicationsProps> = ({ data, first, rows, totalRecords, onPageChange, loading }) => {

    const [visible, setVisible] = useState(false);
    const [nameMedication, setNameMedication] = useState<string | undefined>();
    const [descriptionMedication, setDescriptionMedication] = useState<string | undefined>();

    const debouncedOnPageChange = useDebounce(onPageChange, 400);

    const template2 = {
        layout: 'RowsPerPageDropdown CurrentPageReport PrevPageLink NextPageLink',
        RowsPerPageDropdown: (options: PaginatorRowsPerPageDropdownOptions) => {
            const dropdownOptions = [
                { label: 5, value: 5 },
                { label: 10, value: 10 },
                { label: 20, value: 20 },
                { label: 100, value: 100 }
            ];

            return (
                <React.Fragment>
                    <span className="mx-1" style={{ color: 'var(--text-color)', userSelect: 'none' }}>
                        Items por página:{' '}
                    </span>
                    <Dropdown value={options.value} options={dropdownOptions} onChange={options.onChange} />
                </React.Fragment>
            );
        },
        CurrentPageReport: (options: PaginatorCurrentPageReportOptions) => {
            return (
                <span style={{ color: 'var(--text-color)', userSelect: 'none', width: '120px', textAlign: 'center' }}>
                    {options.first} - {options.last} de {options.totalRecords}
                </span>
            );
        }
    };

    const nameBodyTemplate = (rowData: any) => {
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

    const nameBodyTemplateAmount = (rowData: any) => {
        const [amount, setAmount] = useState(rowData.amount);

        const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = parseFloat(e.target.value);
            setAmount(isNaN(value) ? 0 : value);
        };

        return (
            <input
                type="number"
                value={amount}
                min={0}
                onChange={handleAmountChange}
                style={{ width: '100%', textAlign: 'right', borderRadius: '8px', border: '1px solid #ddd', outline: 'none' }}
            />
        );
    };

    const columns = data.columns.map((col, index) => (
        <Column
            key={index}
            field={col.field}
            header={col.headerName}
            body={col.field === 'name' ? nameBodyTemplate : col.field === 'amount' ? nameBodyTemplateAmount : undefined}
            style={col.field === 'amount' ? { width: 'auto', borderRight: '1px solid #ccc' } : { width: 'auto' }}
        />
    ));

    return (
        <div className="card">
            <Dialog header={nameMedication} visible={visible} style={{ width: '50vw' }} onHide={() => setVisible(false)}>
                <p className="m-0">
                    {descriptionMedication}
                </p>
            </Dialog>
            <Tooltip target=".export-buttons>button" position="bottom" />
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
                <DataTable  value={data.rows} resizableColumns paginator={false} tableStyle={{ width: '100%' }}>
                    {columns}
                </DataTable>
            )}
            <Paginator template={template2} first={first} rows={rows} totalRecords={totalRecords} onPageChange={debouncedOnPageChange} className="justify-content-end" />
        </div>
    );
}

export default TableGeneral;
