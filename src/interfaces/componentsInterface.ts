import { GridColDef } from '@mui/x-data-grid';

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