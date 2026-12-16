<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-aratame — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-aratame-v1`
- **Display Name**: Aratame Governed Verdict Plane
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `aratameVerdictPlaneToRepositoryAnchor` -> `gov.RepositoryAnchor`, `aratameVerdictPlaneToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EvidenceRecord` (PK: `entityId`) — Immutable record of evidence gathered about a file or artifact prior to verdict issuance.
- `VerdictRecord` (PK: `entityId`) — Governed verdict issued by aratame after evaluating evidence against taxonomy and policy.
- `GovernorPolicy` (PK: `entityId`) — Policy governing what actions are permitted against a verdict and under what conditions.
- `LedgerEntry` (PK: `entityId`) — Immutable append-only ledger entry recording a state transition or governance decision.
- `TaxonomyTerm` (PK: `entityId`) — A registered term in the aratame taxonomy used to classify evidence and verdicts.
- `CoverageIndicator` (PK: `entityId`) — Metric measuring the completeness and quality of evidence coverage for a given evaluation.
