

/**
 * Verifica si el campo es un campo de fecha.
 * @param field Nombre del campo a verificar.
 * @returns Verdadero si el campo es un campo de fecha, falso de lo contrario.
 */
export const isDateField = (field: string): boolean => {
	return field === 'period_start' || field === 'period_end' || field === 'date_start' || field === 'date_end';
};

/**
 * Verifica si el campo es un campo de checkbox.
 * @param field Nombre del campo a verificar.
 * @returns Verdadero si el campo es un campo de checkbox, falso de lo contrario.
 */
export const isCheckboxField = (field: string): boolean => {
	return field === 'active';
};

/**
 * Formatea la fecha en formato dd-mm-yyyy.
 * @param date Fecha en formato string yyyy-mm-dd.
 * @returns Fecha formateada en formato dd-mm-yyyy.
 */
export const formatDate = (date: string): string => {
	const [year, month, day] = date.split('-');
	return `${day}-${month}-${year}`;
};

/**
 * Obtiene las columnas disponibles para selección, excluyendo las columnas ya seleccionadas.
 * @param columns Todas las columnas disponibles.
 * @param selectedFields Nombres de los campos ya seleccionados.
 * @param currentField Campo actualmente seleccionado.
 * @returns Columnas disponibles para selección.
 */
export const getAvailableColumns = (columns: any[], selectedFields: string[], currentField: string): any[] => {
	return columns.filter(column => !selectedFields.includes(column.field) || column.field === currentField);
};

export interface DateRangeChangeOptions {
	index: number;
	key: 'startValue' | 'endValue';
	value: string;
}

