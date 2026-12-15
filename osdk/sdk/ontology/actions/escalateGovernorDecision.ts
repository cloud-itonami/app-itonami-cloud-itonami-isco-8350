import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditEntryId: {
      displayName: 'AuditEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditHash: {
      displayName: 'AuditHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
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
    governorTimestamp: {
      displayName: 'GovernorTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    physicsScore: {
      displayName: 'PhysicsScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Flags an audit entry for human-in-the-loop review when the governor cannot auto-approve.
   */
  export interface Params {
    readonly auditEntryId: ActionParam.PrimitiveType<'string'>;

    readonly auditHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isEscalated: ActionParam.PrimitiveType<'boolean'>;

    readonly physicsScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags an audit entry for human-in-the-loop review when the governor cannot auto-approve.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags an audit entry for human-in-the-loop review when the governor cannot auto-approve.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditEntryId
 * @param {ActionParam.PrimitiveType<"string">} [auditHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} governorTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} isEscalated
 * @param {ActionParam.PrimitiveType<"double">} [physicsScore]
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateGovernorDecision extends ActionDefinition<escalateGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateGovernorDecision';
    description: 'Flags an audit entry for human-in-the-loop review when the governor cannot auto-approve.';
    displayName: 'Escalate Governor Decision';
    modifiedEntities: {
      GovernorAuditEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateGovernorDecision.ParamsDefinition;
    rid: 'ri.action.escalate-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-governor-decision';

    signatures: escalateGovernorDecision.Signatures;
  };
  apiName: 'escalateGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'escalate-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateGovernorDecision: escalateGovernorDecision = {
  apiName: 'escalateGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'escalate-governor-decision',
  osdkMetadata: $osdkMetadata,
};
