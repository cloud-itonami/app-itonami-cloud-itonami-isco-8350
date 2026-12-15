import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WatchDutySchedule } from './WatchDutySchedule.js';
import type { EquipmentLogisticsRecord } from './EquipmentLogisticsRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VesselRegistry {
  export type PropertyKeys =
    | 'commissionDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flagState'
    | 'governanceStatus'
    | 'grossTonnage'
    | 'isActive'
    | 'logisticsId'
    | 'scheduleId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselId'
    | 'vesselName';

  export interface Links {
    readonly equipmentLogisticsRecords: $SingleLinkAccessor<EquipmentLogisticsRecord>;
    readonly watchDutySchedules: $SingleLinkAccessor<WatchDutySchedule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommissionDate'
     */
    readonly commissionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlagState'
     */
    readonly flagState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrossTonnage'
     */
    readonly grossTonnage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogisticsId'
     */
    readonly logisticsId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VesselId'
     */
    readonly vesselId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VesselName'
     */
    readonly vesselName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VesselRegistry, VesselRegistry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VesselRegistry.Props = keyof VesselRegistry.Props,
  > = $Osdk.Instance<VesselRegistry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VesselRegistry.Props = keyof VesselRegistry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VesselRegistry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VesselRegistry';
  primaryKeyApiName: 'vesselId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VesselRegistry.ObjectSet;
    props: VesselRegistry.Props;
    linksType: VesselRegistry.Links;
    strictProps: VesselRegistry.StrictProps;
    requiredProps: 'vesselId';
    apiName: 'VesselRegistry';
    description: 'A registered vessel record that serves as the operational scope for crew scheduling and logistics.';
    displayName: 'Vessel Registry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      equipmentLogisticsRecords: $ObjectMetadata.Link<EquipmentLogisticsRecord, false>;
      watchDutySchedules: $ObjectMetadata.Link<WatchDutySchedule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'vesselId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommissionDate'
       */
      commissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagState'
       */
      flagState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrossTonnage'
       */
      grossTonnage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogisticsId'
       */
      logisticsId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VesselId'
       */
      vesselId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VesselName'
       */
      vesselName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VesselRegistry';
    status: 'ACTIVE';
    titleProperty: 'vesselId';
    type: 'object';
    visibility: undefined;
  };
}

export const VesselRegistry = {
  type: 'object',
  apiName: 'VesselRegistry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'vesselId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VesselRegistry',
  },
} satisfies VesselRegistry & { internalDoNotUseMetadata: { rid: string } } as VesselRegistry;
