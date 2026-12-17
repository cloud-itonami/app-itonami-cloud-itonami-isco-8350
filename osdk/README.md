<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isco-8350 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-835-v1`
- **Display Name**: ISCO-8350 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isco8350ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isco8350ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isco8350SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISCO-8350).
- `Isco8350ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ShokugyoGyoseiBunrui.
- `Isco8350CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISCO-8350 concepts to external registries.
- `Isco8350Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISCO-8350.
