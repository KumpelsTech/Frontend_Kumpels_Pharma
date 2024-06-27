import { GridColDef } from '@mui/x-data-grid';

export interface listPageFilter {
  page: number;
  pageSize: number;
  uuid?: string;
  filters?: Filter[];
}

export interface Filter {
  field: string;
  value: string[] | string;
  pattern: string;
  type: string;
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