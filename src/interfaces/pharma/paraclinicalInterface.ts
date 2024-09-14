export interface DataParaclinical {
    size: string;
    size_date: string;
    usualWeight: string;
    usualWeight_date: string;
    currentWeight: string;
    currentWeight_date: string;
    bodyTemperature: string;
    bodyTemperature_date: string;
    bloodPressure: string;
    bloodPressure_date: string;
    heartRate: string;
    heartRate_date: string;
    respiratoryRate: string;
    respiratoryRate_date: string;
    pain: string;
    glucose: string;
    glucose_date: string;
    inr: string;
    inr_date: string;
    pt: string;
    pt_date: string;
    ast: string;
    ast_date: string;
    alt: string;
    alt_date: string;
    idealWeight: string;
    bsa: string;
    imc: string;
    wl: string;
    cc: string;
    tfg: string;
    creatinine: string;
}

export type FirstTable = Pick<DataParaclinical, 'currentWeight' | 'currentWeight_date' | 'usualWeight' | 'usualWeight_date' | 'idealWeight' | 'size' | 'size_date' | 'bsa' | 'imc' | 'wl'>;

export type SecondTable = Pick<DataParaclinical, 'bodyTemperature' | 'bodyTemperature_date' | 'bloodPressure' | 'bloodPressure_date' | 'heartRate' | 'heartRate_date' | 'respiratoryRate' | 'respiratoryRate_date' | 'pain'>;

export type ThirdTable = Pick<DataParaclinical, 'glucose' | 'glucose_date' | 'inr' | 'inr_date' | 'pt' | 'pt_date' | 'ast' | 'ast_date' | 'alt' | 'alt_date' | 'cc' | 'tfg' | 'creatinine'>;
