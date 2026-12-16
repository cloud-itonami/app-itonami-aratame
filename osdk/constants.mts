export const REPO_FULL_NAME = "cloud-itonami/app-itonami-aratame" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-aratame-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aratameverdictplane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAratame" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aratame Governed Verdict Plane" as const;
export const ONTOLOGY_SUMMARY = "Ontology for aratame (改め), a governed malware verdict plane that turns evidence about a file into a verdict and governs what actions are permitted against that verdict." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "aratameVerdictPlaneToRepositoryAnchor",
    "fromObject": "EvidenceRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "aratameVerdictPlaneToCanonicalParent",
    "fromObject": "EvidenceRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "LedgerEntry": "entityId",
  "TaxonomyTerm": "entityId",
  "CoverageIndicator": "entityId"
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
  "register-taxonomy-term": {
    "objectType": "TaxonomyTerm",
    "primaryKey": "entityId"
  },
  "measure-coverage": {
    "objectType": "CoverageIndicator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
