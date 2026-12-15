import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveWatchSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dutyType: {
      displayName: 'DutyType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vesselId: {
      displayName: 'VesselId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    watchEnd: {
      displayName: 'WatchEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    watchStart: {
      displayName: 'WatchStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Marks a watch duty schedule as governor-approved after passing the governance pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dutyType?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselId: ActionParam.PrimitiveType<'string'>;

    readonly watchEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly watchStart: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a watch duty schedule as governor-approved after passing the governance pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveWatchSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveWatchSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a watch duty schedule as governor-approved after passing the governance pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dutyType]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselId
 * @param {ActionParam.PrimitiveType<"timestamp">} watchEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} watchStart
 */
export interface approveWatchSchedule extends ActionDefinition<approveWatchSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveWatchSchedule';
    description: 'Marks a watch duty schedule as governor-approved after passing the governance pipeline.';
    displayName: 'Approve Watch Schedule';
    modifiedEntities: {
      WatchDutySchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: approveWatchSchedule.ParamsDefinition;
    rid: 'ri.action.approve-watch-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-watch-schedule';

    signatures: approveWatchSchedule.Signatures;
  };
  apiName: 'approveWatchSchedule';
  type: 'action';
  unsanitizedApiName: 'approve-watch-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveWatchSchedule: approveWatchSchedule = {
  apiName: 'approveWatchSchedule',
  type: 'action',
  unsanitizedApiName: 'approve-watch-schedule',
  osdkMetadata: $osdkMetadata,
};
