export const REPO_FULL_NAME = "cloud-itonami/app-itonami-aratame" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-aratame-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aratameverdictplane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAratame" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aratame Governed Verdict Plane" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the aratame (改め) checkpoint inspection system that transforms file evidence into governed malware verdicts and controls downstream actions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aratame-verdict-plane-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EvidenceRecord": "entityId",
  "VerdictRecord": "entityId",
  "GovernorPolicy": "entityId",
  "CoverageIndicator": "entityId",
  "LedgerEntry": "entityId",
  "TaxonomyTerm": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-verdict": {
    "objectType": "VerdictRecord",
    "primaryKey": "entityId"
  },
  "apply-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "record-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "measure-coverage": {
    "objectType": "CoverageIndicator",
    "primaryKey": "entityId"
  },
  "register-taxonomy-term": {
    "objectType": "TaxonomyTerm",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
