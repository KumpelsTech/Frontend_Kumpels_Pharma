

export const tabLabels = [
    "Medicamentos",
    "Paraclínicos",
    "Alertas",
    "Intervenciones",
    "Historial"
];

export const tabLabelsOnTime = [
    "Dispensación",
    "Entrega",
    "Devoluciones"
];

export const tabPaths = [
    "medicines",
    "paraclinical",
    "alerts",
    "interventions",
    "history"
];

export const tabPathsOntime = [
    "dispensation",
    "delivery",
    "returns"
];

export interface AssignPatientsProps {
    codeService: string;
}

export interface patient {
    code: string;
    patient_code: string;
    row_number: string;
    period_end: null;
    t_identification: string;
    identification: string;
    first_name: string;
    last_name: string;
    history_clinic: string;
    code_episode: string;
    bed: string;
    period_start: string;
    birth_date: string;
    sex: string;
    name: string;
    age: string;
    isActive: boolean;
    identificationFormat: string;
    alerts: number;
    max_query: number;
}

export interface tableListPatient {
    patient_code: string;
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
    alerts: number
}

export interface patientsData {
    totalPatients: number;
    totalPatientsActive: number;
    patients: [patient],
}


export interface DetailsPatientI {
    epId: string;
    alerts: string;
    age: number;
    name: string;
    sex: string;
    identificationFormat: string;
    birthDateFormatted: string;
    data: Data;
    diagnosis: Diagnosis[];
    allergies: Allergy[];
}

export interface Allergy {
    observation: string;
    code: string;
    atc_medications: AtcMedications;
}

export interface AtcMedications {
    translations: string;
}

export interface Data {
    medical_service: MedicalService;
    period_start_format: string;
    period_end_format: string;
}

export interface MedicalService {
    id: string;
    history_clinic: string;
    episode_of_cares: EpisodeOfCare[];
}

export interface EpisodeOfCare {
    name_doctor: string;
    bed: string;
    period_start: Date;
    period_end: Date;
    specialty: Specialty;
    code_episode: string;
}

export interface Specialty {
    name: string;
}

export interface Diagnosis {
    date_report: Date;
    rank_report: string;
    observations: null;
    diagnosis_code: DiagnosisCode;
}

export interface DiagnosisCode {
    code: string;
    translations: string;
}

export interface DataPatientSearch {
    uuid: string;
    id_episode_search: string;
    name: string;
    hc: string;
    bed: string;
    ep: string;
    code_episode_of_care: string
}

export interface CritSearch {
    name?: string;
    hc?: string;
    bed?: string;
    ep?: string;
}