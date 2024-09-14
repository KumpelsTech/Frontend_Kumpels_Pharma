import { GridColDef } from '@mui/x-data-grid';
import { RouteI } from '../routesIterface';

export interface listPageFilter {
  page: number;
  pageSize: number;
  uuid?: string;
  filters?: Filter[];
}

export interface DataTables {
  columns: GridColDef[],
  rows: Object[],
}

export interface DataTableProps {
  data: {
    columns: GridColDef[],
    rows: Object[],
  }
}

export interface AccordionOptionsProps {
  title: JSX.Element;
  content: JSX.Element;
}

export interface NavigateProps {
  value: number;
  handleChange: (event: React.SyntheticEvent, newValue: number) => void;
}

export interface SidebarProps {
  isSidebarCollapsed: boolean;
  routes: RouteI[];
  toggleSidebar: () => void;
}

export interface DataGridCustomProps extends DataTableProps {
  page: number;
  pageSize: number;
  rowCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export interface CodeBody {
  uuid: string;
}

export interface TableProps {
  title: string;
  columns: { key: string, label: string }[];
  rows: { [key: string]: number | string }[];
  loading: boolean;
}

export interface TableDefinitionGeneral {
  columns: { field: string, headerName: string }[];
  rows: { [key: string]: any }[];
}

export interface critSearch {
  pattern: string;
}

export interface DataPatientEnc {
  uuid: string;
  full_name: string;
  episode: string;
}

interface Column {
  field: string;
  headerName: string;
}

export interface Filter {
  field: string;
  pattern: 'contain' | 'equals' | 'range' | 'custom' | '';
  value: string | boolean | number;
  startValue?: string | number;
  endValue?: string | number;
  type: string;
  operator?: '<' | '<=' | '>' | '>=' | '<>';
  second_operator?: '<' | '<=' | '>' | '>=' | '<>';
}

export interface DynamicFiltersProps {
  columns: Column[];
  onApplyFilters: (filters: Filter[]) => void;
  onExportData: () => void;
}

export interface TableGeneralProps {

  data: TableDefinitionGeneral;

  first: number;

  rows: number;

  totalRecords: number;

  onPageChange: (e: { first: number, rows: number }) => void;

  loading: boolean;

  onChangeAmount?: (e: { index: string, value: number }) => void;
}