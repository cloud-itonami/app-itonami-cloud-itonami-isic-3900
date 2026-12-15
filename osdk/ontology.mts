import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3900 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRemediationProgram = defineObject({
  apiName: "RemediationProgram",
  displayName: "Remediation Program",
  pluralDisplayName: "Remediation Programs",
  description: "A contaminated-site remediation program record that aggregates all operational phases, advisory decisions, and governance outcomes for a single site cleanup effort.",
  primaryKeyPropertyApiName: "programId",
  titlePropertyApiName: "programId",
  implementsInterfaces: interfaceMapping,
  properties: {
    programId: str(),
    siteName: str(),
    isicCode: str(),
    status: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemediationPhase = defineObject({
  apiName: "RemediationPhase",
  displayName: "Remediation Phase",
  pluralDisplayName: "Remediation Phases",
  description: "A discrete phase in the remediation StateGraph pipeline (intake, advise, govern, decide, commit, or hold) with associated transition metadata.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    enteredAt: ts(),
    exitedAt: ts(),
    isTerminal: bool(),
    requiresApproval: bool(),
    programId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryRecommendation = defineObject({
  apiName: "AdvisoryRecommendation",
  displayName: "Advisory Recommendation",
  pluralDisplayName: "Advisory Recommendations",
  description: "An advisory output from the RemediationOpsAdvisor component proposing remediation actions, resource allocation, or risk mitigation strategies.",
  primaryKeyPropertyApiName: "recommendationId",
  titlePropertyApiName: "recommendationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recommendationId: str(),
    advisoryText: str(),
    riskScore: dbl(),
    confidenceLevel: dbl(),
    generatedAt: ts(),
    isApproved: bool(),
    programId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A governance decision record produced by the SiteRemediationOpsGovernor, capturing the outcome of the decide phase including commit or hold directives.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    decidedAt: ts(),
    approvalRequired: bool(),
    complianceFlag: bool(),
    recommendationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording state transitions, advisory outputs, governance decisions, and operator interventions for operational transparency.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventPayload: str(),
    recordedAt: ts(),
    operatorId: str(),
    isImmutable: bool(),
    programId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasteManagementCoordination = defineObject({
  apiName: "WasteManagementCoordination",
  displayName: "Waste Management Coordination",
  pluralDisplayName: "Waste Management Coordinations",
  description: "A coordination record for waste management activities associated with the remediation program, tracking soil excavation, treatment, and disposal logistics without direct equipment",
  primaryKeyPropertyApiName: "coordinationId",
  titlePropertyApiName: "coordinationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coordinationId: str(),
    activityType: str(),
    volumeEstimate: dbl(),
    hazardClassification: str(),
    scheduledDate: ts(),
    isBackOfficeOnly: bool(),
    programId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProgramPhases = defineLink({
  apiName: "programPhases",
  one: {
    object: objRemediationProgram,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationPhase,
    metadata: {
      apiName: "program",
      displayName: "program",
      pluralDisplayName: "program",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "programId",
});

export const linkProgramAdvisories = defineLink({
  apiName: "programAdvisories",
  one: {
    object: objRemediationProgram,
    metadata: {
      apiName: "advisories",
      displayName: "advisories",
      pluralDisplayName: "advisories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "program",
      displayName: "program",
      pluralDisplayName: "program",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "programId",
});

export const linkAdvisoryGovernance = defineLink({
  apiName: "advisoryGovernance",
  one: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "advisory",
      displayName: "advisory",
      pluralDisplayName: "advisory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recommendationId",
});

export const linkProgramAuditTrail = defineLink({
  apiName: "programAuditTrail",
  one: {
    object: objRemediationProgram,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "program",
      displayName: "program",
      pluralDisplayName: "program",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "programId",
});

export const linkProgramWasteCoordination = defineLink({
  apiName: "programWasteCoordination",
  one: {
    object: objRemediationProgram,
    metadata: {
      apiName: "wasteCoordinations",
      displayName: "wasteCoordinations",
      pluralDisplayName: "wasteCoordinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasteManagementCoordination,
    metadata: {
      apiName: "program",
      displayName: "program",
      pluralDisplayName: "program",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "programId",
});

export const actionInitiateRemediationProgram = defineCreateObjectAction({
  objectType: objRemediationProgram,
  apiName: "initiate-remediation-program",
  displayName: "Initiate Remediation Program",
  description: "Creates a new remediation program record and transitions it to the intake phase, establishing the StateGraph pipeline for the contaminated site.",
  status: "active",
  parameterConfiguration: {
    programId: reqStr(),
    siteName: reqStr(),
    isicCode: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisoryRecommendation = defineCreateObjectAction({
  objectType: objAdvisoryRecommendation,
  apiName: "generate-advisory-recommendation",
  displayName: "Generate Advisory Recommendation",
  description: "Invokes the RemediationOpsAdvisor to produce an advisory recommendation based on current program state, risk assessments, and historical data.",
  status: "active",
  parameterConfiguration: {
    recommendationId: reqStr(),
    advisoryText: reqStr(),
    riskScore: reqDbl(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "execute-governance-decision",
  displayName: "Execute Governance Decision",
  description: "Processes the SiteRemediationOpsGovernor decision logic to produce a commit, hold, or escalate outcome, respecting human-approval interrupt constraints.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable audit trail entry capturing state transitions, advisory outputs, or governance decisions for operational transparency.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventPayload: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateWasteManagementActivity = defineCreateObjectAction({
  objectType: objWasteManagementCoordination,
  apiName: "coordinate-waste-management-activity",
  displayName: "Coordinate Waste Management Activity",
  description: "Creates or updates a waste management coordination record for back-office planning of excavation, treatment, transport, or disposal activities.",
  status: "active",
  parameterConfiguration: {
    coordinationId: reqStr(),
    activityType: reqStr(),
    volumeEstimate: reqDbl(),
    hazardClassification: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
