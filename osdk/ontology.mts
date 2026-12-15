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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8350 under ADR-2608130100 and ADR-0093.",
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

export const objWatchDutySchedule = defineObject({
  apiName: "WatchDutySchedule",
  displayName: "Watch / Duty Schedule",
  pluralDisplayName: "Watch / Duty Schedules",
  description: "A time-bounded watch or duty roster entry assigned to a deck crew member on a vessel.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    vesselId: str(),
    watchStart: ts(),
    watchEnd: ts(),
    dutyType: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeckCrewMember = defineObject({
  apiName: "DeckCrewMember",
  displayName: "Deck Crew Member",
  pluralDisplayName: "Deck Crew Members",
  description: "An individual crew member registered under ISCO-08 8350 occupation classification.",
  primaryKeyPropertyApiName: "crewMemberId",
  titlePropertyApiName: "crewMemberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewMemberId: str(),
    crewName: str(),
    iscoCode: str(),
    certificationLevel: int(),
    enlistmentDate: ts(),
    isActive: bool(),
    scheduleId: str(),
    serviceRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentLogisticsRecord = defineObject({
  apiName: "EquipmentLogisticsRecord",
  displayName: "Equipment Logistics Record",
  pluralDisplayName: "Equipment Logistics Records",
  description: "A supply or equipment logistics entry tracking provisioning and maintenance for deck operations.",
  primaryKeyPropertyApiName: "logisticsId",
  titlePropertyApiName: "logisticsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logisticsId: str(),
    equipmentName: str(),
    quantity: int(),
    unitCost: dbl(),
    lastInspection: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditEntry = defineObject({
  apiName: "GovernorAuditEntry",
  displayName: "Governor Audit Entry",
  pluralDisplayName: "Governor Audit Entrys",
  description: "An immutable audit record produced by the DeckCrewGovernor for each governed decision.",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    decisionOutcome: str(),
    governorTimestamp: ts(),
    isEscalated: bool(),
    physicsScore: dbl(),
    auditHash: str(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselRegistry = defineObject({
  apiName: "VesselRegistry",
  displayName: "Vessel Registry",
  pluralDisplayName: "Vessel Registrys",
  description: "A registered vessel record that serves as the operational scope for crew scheduling and logistics.",
  primaryKeyPropertyApiName: "vesselId",
  titlePropertyApiName: "vesselId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vesselId: str(),
    vesselName: str(),
    grossTonnage: dbl(),
    flagState: str(),
    commissionDate: ts(),
    isActive: bool(),
    scheduleId: str(),
    logisticsId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRecord = defineObject({
  apiName: "ServiceRecord",
  displayName: "Service Record",
  pluralDisplayName: "Service Records",
  description: "A logged service or maintenance record for a crew member or vessel system.",
  primaryKeyPropertyApiName: "serviceRecordId",
  titlePropertyApiName: "serviceRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    serviceRecordId: str(),
    serviceType: str(),
    serviceDate: ts(),
    durationMinutes: int(),
    notes: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToCrewMember = defineLink({
  apiName: "assignedToCrewMember",
  one: {
    object: objWatchDutySchedule,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeckCrewMember,
    metadata: {
      apiName: "watchDutySchedules",
      displayName: "watchDutySchedules",
      pluralDisplayName: "watchDutySchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkOperatedByVessel = defineLink({
  apiName: "operatedByVessel",
  one: {
    object: objWatchDutySchedule,
    metadata: {
      apiName: "vessels",
      displayName: "vessels",
      pluralDisplayName: "vessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselRegistry,
    metadata: {
      apiName: "watchDutySchedules",
      displayName: "watchDutySchedules",
      pluralDisplayName: "watchDutySchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkAuditedByGovernor = defineLink({
  apiName: "auditedByGovernor",
  one: {
    object: objWatchDutySchedule,
    metadata: {
      apiName: "governorAuditEntries",
      displayName: "governorAuditEntries",
      pluralDisplayName: "governorAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorAuditEntry,
    metadata: {
      apiName: "watchDutySchedules",
      displayName: "watchDutySchedules",
      pluralDisplayName: "watchDutySchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkSuppliedToVessel = defineLink({
  apiName: "suppliedToVessel",
  one: {
    object: objEquipmentLogisticsRecord,
    metadata: {
      apiName: "vessels",
      displayName: "vessels",
      pluralDisplayName: "vessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselRegistry,
    metadata: {
      apiName: "equipmentLogisticsRecords",
      displayName: "equipmentLogisticsRecords",
      pluralDisplayName: "equipmentLogisticsRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logisticsId",
});

export const linkLoggedForCrewMember = defineLink({
  apiName: "loggedForCrewMember",
  one: {
    object: objServiceRecord,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeckCrewMember,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceRecordId",
});

export const actionApproveWatchSchedule = defineCreateObjectAction({
  objectType: objWatchDutySchedule,
  apiName: "approve-watch-schedule",
  displayName: "Approve Watch Schedule",
  description: "Marks a watch duty schedule as governor-approved after passing the governance pipeline.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    vesselId: reqStr(),
    watchStart: reqTs(),
    watchEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorAuditEntry,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Flags an audit entry for human-in-the-loop review when the governor cannot auto-approve.",
  status: "active",
  parameterConfiguration: {
    auditEntryId: reqStr(),
    decisionOutcome: reqStr(),
    governorTimestamp: reqTs(),
    isEscalated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterEquipmentSupply = defineCreateObjectAction({
  objectType: objEquipmentLogisticsRecord,
  apiName: "register-equipment-supply",
  displayName: "Register Equipment Supply",
  description: "Creates or updates an equipment logistics record for vessel provisioning.",
  status: "active",
  parameterConfiguration: {
    logisticsId: reqStr(),
    equipmentName: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogServiceRecord = defineCreateObjectAction({
  objectType: objServiceRecord,
  apiName: "log-service-record",
  displayName: "Log Service Record",
  description: "Records a maintenance or service event against a crew member or vessel system.",
  status: "active",
  parameterConfiguration: {
    serviceRecordId: reqStr(),
    serviceType: reqStr(),
    serviceDate: reqTs(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateCrewMember = defineCreateObjectAction({
  objectType: objDeckCrewMember,
  apiName: "deactivate-crew-member",
  displayName: "Deactivate Crew Member",
  description: "Sets a crew member as inactive, removing them from future scheduling eligibility.",
  status: "active",
  parameterConfiguration: {
    crewMemberId: reqStr(),
    crewName: reqStr(),
    iscoCode: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
