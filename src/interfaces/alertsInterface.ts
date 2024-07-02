// Estas interfaces se usan poara

export interface DataAlerts {
    knownIssue: KnownIssue[];
    knownIssueGenerate: KnownIssueGenerate[];
}

export interface KnownIssue {
    uuid: string;
    identified_date_time: string;
    author_type: string;
    created_at: string;
    patient: Patient;
    KnownIssue: KnownIssueClass;
    DetectedIssueStatus: DetectedIssueStatus;
    agents: AgentDaTa[];
}

export interface AgentDaTa {
    medicationinfo: string;
}

export interface KnownIssueClass {
    detail: string;
    KnownIssueCategory: DetectedIssueStatus;
    KnownIssueSeverity: DetectedIssueStatus;
}

export interface DetectedIssueStatus {
    code: string;
}

export interface Patient {
    name: string;
}

export interface KnownIssueGenerate {
    uuid: string;
    identified_date_time: string;
    warning: string;
    created_at: string;
    patient: Patient;
    KnownIssueCategory: DetectedIssueStatus;
    KnownIssueSeverity: DetectedIssueStatus;
    DetectedIssueStatus: DetectedIssueStatus;
    user: User;
    agents: AgentDaTa[];
}

export interface User {
    name_user: string;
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
    severity: string;
    status: string;
    agents: AgentDaTa[];
};

export interface AlertDataGenerate {
    alertCode: string;
    alertType: string;
    reportDate: string;
    patientName: string;
    reportedBy: string;
    detectionDate: string;
    details: string;
    severity: string;
    status: string;
    agents: AgentDaTa[];
};

export interface AlertOptionsResponse {
    type: AlertOption[];
    risk: AlertOption[];
    status: AlertOption[];
}

export interface AlertOption {
    id: string;
    display: string;
}

export interface AlertDataSave {
    patient_id: string;
    id_report: string;
    date_report: string;
    adver: string;
    agents: string[];
    type_alert: string;
    level_alert: string;
    status_alert: string;
}


export interface optionsAlertsIntervention {
    code: string;
    alert: string;
    source: string;
}


export interface optionsIntervention {
    processStage: { label: string, value: string }[];
    intervene: { label: string, value: string }[];
    actionFramework: { label: string, value: string }[];
    status: { label: string, value: string }[];
}