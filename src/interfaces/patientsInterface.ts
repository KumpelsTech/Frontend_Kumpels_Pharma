export interface patientsList {
    page: number;
    pageSize: number;
    filters?: [];
}


export interface patient {
    code: string;
    row_number: string;
    discharge_date: null;
    t_identification: string;
    identification: string;
    first_name: string;
    last_name: string;
    hc: string;
    episode: string;
    bed: string;
    date_of_entry: string;
    birth_date: string;
    sex: string;
    name: string;
    age: string;
    isActive: boolean;
    identificationFormat: string;
    alerts: number | null;
}

export interface tableListPatient {
    code: string,
    isActive: boolean,
    identification: string,
    names: string,
    hc: string,
    epi: string,
    bed: string,
    gen: string,
    age: number,
    dateIng: string,
    dateEg: string
    alerts: number,
}

export interface patientsData {
    totalPatients: number;
    patients: [patient]
}


export type PatientDetails = {
    data?: Data;
    alerts?: string;
    age?: number;
    name: string;
    identificationFormat: string;
    birth_date: string;
    date_of_entry?: string;
    discharge_date?: string;
    p_diagnostic?: Diagnostic[];
    s_diagnostic?: Diagnostic[];
    allergies?: Allergies[];
}

export type Data = {
    Bed?: null;
    sex?: string;
    episode: string;
    identification?: string;
    medical_services?: MedicalService[];
}

export type MedicalService = {
    name_doctor?: string;
    specialty?: Specialty;
}

export type Specialty = {
    name?: string;
}

export type Diagnostic = {
    code?: string;
    detection_date?: Date;
    status?: string;
    description?: null;
}


export type Allergies = {
    code?: string;
    description?: null;
}
