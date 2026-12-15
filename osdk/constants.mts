export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3900" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-390-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.siteremediationops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3900" as const;
export const ONTOLOGY_DISPLAY_NAME = "Contaminated-Site Remediation Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Back-office ontology for coordinating ISIC Rev.4 3900 remediation activities and waste management services across intake, advisory, governance, and decision phases without direct equipment control or" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/site-remediation-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RemediationProgram": "programId",
  "RemediationPhase": "phaseId",
  "AdvisoryRecommendation": "recommendationId",
  "GovernanceDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "WasteManagementCoordination": "coordinationId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-remediation-program": {
    "objectType": "RemediationProgram",
    "primaryKey": "programId"
  },
  "generate-advisory-recommendation": {
    "objectType": "AdvisoryRecommendation",
    "primaryKey": "recommendationId"
  },
  "execute-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "coordinate-waste-management-activity": {
    "objectType": "WasteManagementCoordination",
    "primaryKey": "coordinationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
