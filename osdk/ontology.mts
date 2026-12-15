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
  description: "Common governed interface for cloud-itonami/app-itonami-aratame under ADR-2608130100 and ADR-0093.",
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

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "A single piece of evidence about a file submitted for examination, such as a hash, metadata, or behavioral observation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceAdapter: str(),
    evidenceType: str(),
    payloadDigest: str(),
    collectedAt: ts(),
    confidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerdictRecord = defineObject({
  apiName: "VerdictRecord",
  displayName: "Verdict Record",
  pluralDisplayName: "Verdict Records",
  description: "The final determination produced by the aratame verdict engine after examining all evidence for a file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetFileHash: str(),
    verdictOutcome: str(),
    governorDecision: str(),
    issuedAt: ts(),
    isFinal: bool(),
    evidenceCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule that maps verdict outcomes to permitted downstream actions, enforced by the governor module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    triggerOutcome: str(),
    permittedAction: str(),
    isActive: bool(),
    priority: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageIndicator = defineObject({
  apiName: "CoverageIndicator",
  displayName: "Coverage Indicator",
  pluralDisplayName: "Coverage Indicators",
  description: "A metric tracking whether a file or system area has been fully examined, ensuring no scan gap is silently treated as clean.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indicatorName: str(),
    coverageRatio: dbl(),
    lastMeasuredAt: ts(),
    isAdequate: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An immutable append-only record of a governance event, providing audit trail for every verdict and action taken.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxonomyTerm = defineObject({
  apiName: "TaxonomyTerm",
  displayName: "Taxonomy Term",
  pluralDisplayName: "Taxonomy Terms",
  description: "A classification term in the aratame taxonomy used to categorize files and verdicts by threat family or behavior class.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    termLabel: str(),
    termCode: str(),
    parentTermId: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEvidenceSupportsVerdict = defineLink({
  apiName: "evidenceSupportsVerdict",
  one: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "verdictRecords",
      displayName: "verdictRecords",
      pluralDisplayName: "verdictRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerdictRecord,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictGovernedByPolicy = defineLink({
  apiName: "verdictGovernedByPolicy",
  one: {
    object: objVerdictRecord,
    metadata: {
      apiName: "governorPolicies",
      displayName: "governorPolicies",
      pluralDisplayName: "governorPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "verdictRecords",
      displayName: "verdictRecords",
      pluralDisplayName: "verdictRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageGatesVerdict = defineLink({
  apiName: "coverageGatesVerdict",
  one: {
    object: objCoverageIndicator,
    metadata: {
      apiName: "verdictRecords",
      displayName: "verdictRecords",
      pluralDisplayName: "verdictRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerdictRecord,
    metadata: {
      apiName: "coverageIndicators",
      displayName: "coverageIndicators",
      pluralDisplayName: "coverageIndicators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsVerdict = defineLink({
  apiName: "ledgerRecordsVerdict",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "verdictRecords",
      displayName: "verdictRecords",
      pluralDisplayName: "verdictRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerdictRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaxonomyClassifiesVerdict = defineLink({
  apiName: "taxonomyClassifiesVerdict",
  one: {
    object: objTaxonomyTerm,
    metadata: {
      apiName: "verdictRecords",
      displayName: "verdictRecords",
      pluralDisplayName: "verdictRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerdictRecord,
    metadata: {
      apiName: "taxonomyTerms",
      displayName: "taxonomyTerms",
      pluralDisplayName: "taxonomyTerms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIssueVerdict = defineCreateObjectAction({
  objectType: objVerdictRecord,
  apiName: "issue-verdict",
  displayName: "Issue Verdict",
  description: "Creates a new VerdictRecord from accumulated EvidenceRecords, enforcing that a scan which could not run never returns a clean verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetFileHash: reqStr(),
    verdictOutcome: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "apply-governor-policy",
  displayName: "Apply Governor Policy",
  description: "Activates or deactivates a governor policy rule and re-evaluates pending verdicts against the updated policy set.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    triggerOutcome: reqStr(),
    permittedAction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "record-ledger-entry",
  displayName: "Record Ledger Entry",
  description: "Appends an immutable entry to the governance ledger, capturing verdict issuance, policy application, or action execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMeasureCoverage = defineCreateObjectAction({
  objectType: objCoverageIndicator,
  apiName: "measure-coverage",
  displayName: "Measure Coverage",
  description: "Updates a CoverageIndicator with the latest measurement, flagging inadequate coverage that would invalidate a verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorName: reqStr(),
    coverageRatio: reqDbl(),
    lastMeasuredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterTaxonomyTerm = defineCreateObjectAction({
  objectType: objTaxonomyTerm,
  apiName: "register-taxonomy-term",
  displayName: "Register Taxonomy Term",
  description: "Adds or updates a taxonomy term used to classify verdicts by threat family or behavioral category.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    termLabel: reqStr(),
    termCode: reqStr(),
    parentTermId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
