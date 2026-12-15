export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8350" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-835-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.deckcrewscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8350" as const;
export const ONTOLOGY_DISPLAY_NAME = "Deck Crew Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8350 (Ships' Deck Crews and Related Workers) covering watch/duty scheduling, equipment logistics, and governor-gated audit governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/deck-crew-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WatchDutySchedule": "scheduleId",
  "DeckCrewMember": "crewMemberId",
  "EquipmentLogisticsRecord": "logisticsId",
  "GovernorAuditEntry": "auditEntryId",
  "VesselRegistry": "vesselId",
  "ServiceRecord": "serviceRecordId"
} as const;
export const ACTION_BINDINGS = {
  "approve-watch-schedule": {
    "objectType": "WatchDutySchedule",
    "primaryKey": "scheduleId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorAuditEntry",
    "primaryKey": "auditEntryId"
  },
  "register-equipment-supply": {
    "objectType": "EquipmentLogisticsRecord",
    "primaryKey": "logisticsId"
  },
  "log-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "serviceRecordId"
  },
  "deactivate-crew-member": {
    "objectType": "DeckCrewMember",
    "primaryKey": "crewMemberId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
