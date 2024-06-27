export interface DataAlerts {
    uuid: string;
    identified_date_time: string;
    author_type: string;
    created_at: string;
    patient: Patient;
    KnownIssue: KnownIssue;
}

export interface KnownIssue {
    detail: string;
    KnownIssueCategory: KnownIssueCategoryClass;
    KnownIssueSeverity: KnownIssueCategoryClass;
}

export interface KnownIssueCategoryClass {
    code: string;
}

export interface Patient {
    name: string;
}


export interface AlertData {
    alertCode: string;
    alertType: string;
    reportDate: string;
    patientName: string;
    reportedBy: string;
    detectionDate: string;
    details: string;
};