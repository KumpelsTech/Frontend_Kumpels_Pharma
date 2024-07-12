
// Estas interfaces se usan poara

export interface DataAlerts {
    knownIssue: KnownIssue[];
    knownIssueGenerate: KnownIssueGenerate[];
}
// Interface para el detalle de la alerta
export interface AlertDataFromIntervention {
    id: number;
    uuid: string;
    identified_date_time: string;
    author_type: string;
    created_at: string;
    DetectedIssueStatus?: {
        DetectedIssueStatusI18ns: {
            display: string;
        }[];
    };
    KnownIssue?: {
        detail: string;
        KnownIssueCategory: {
            code: string;
        };
    };
    warning?: string;
    patient?: {
        name: string;
    };
    user?: {
        name_user: string;
    };
    agents: AgentDaTa[];
}

// Props para el componente del modal de alerta
export interface AlertModalProps {
    visible: boolean;
    onHide: () => void;
    alertId: string;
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
    interventions: InterventionDat[];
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
    KnownIssueSeverityI18ns: KnownIssueSeverityI18ns[];
    DetectedIssueStatusI18ns: DetectedIssueStatusI18n[];
}

export interface KnownIssueSeverityI18ns {
    display: string
}

export interface DetectedIssueStatusI18n {
    display: string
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
    interventions: InterventionDat[];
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
    interventions: InterventionDat[];
};

export interface InterventionDat {
    code: string;
    status: string;
    action: string;
    date: string;

}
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
    interventions: InterventionDat[];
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

export interface dataInterventions {
    comment: string;
    date_detected: string;
    step_process: string;
    intervene: string;
    action: string;
    status: string;
    uuid: string;
    name_int: string;
    alert_id?: string;
    display?: string;
    date_detected_system?: string;

}

export interface dataModalIntervention {
    action: string;
    code: string;
    comment: string;
    date: string;
    datedetected: string;
    intervene: string;
    status: string;
    step: string;
}
