export interface DataAllMedications {
    all_active: number,
    all_prescription: number,
    unident_count: number,
    prescriptionsWithMedication: DataMedications[]
}

export interface DataMedications {
    prescription: Prescription;
    medication: Medication[];
}

export interface Medication {
    code?: string;
    medication_id?: string;
    medication_description?: string;
    form_description?: string;
    symbol?: string;
    concatenated_strength?: string;
}

export interface Prescription {
    code_pres: string
    row_number: number;
    dose: string;
    frecuency: string;
    route: string;
    date_start: string;
    date_end: string;
    status: boolean;
    unidentified_medication: string
    quantity: number;
    max_query: number;
}

export interface tableListMedication {
    name: string,
    code: string,
    potency: string,
    amount: any
    dose: string,
    frecuency: string,
    route: string,
    date: string,
    status: boolean
}

export interface MedicationsUniquePrescription {
    medication_id: string;
    medication_code: string;
    name_format: string;
    atc_format: string;
    row_number: string;
    date: string;
    total_records: string;
    total_alerts: string;
}

export interface tableUniqueMedication {
    code: string;
    nameMedication: string;
    atcMedication: string;
}
