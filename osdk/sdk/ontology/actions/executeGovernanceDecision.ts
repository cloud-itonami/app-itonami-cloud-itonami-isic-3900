import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeGovernanceDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalRequired: {
      displayName: 'ApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    complianceFlag: {
      displayName: 'ComplianceFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorRationale: {
      displayName: 'GovernorRationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendationId: {
      displayName: 'RecommendationId';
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
   * Processes the SiteRemediationOpsGovernor decision logic to produce a commit, hold, or escalate outcome, respecting human-approval interrupt constraints.
   */
  export interface Params {
    readonly approvalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly complianceFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRationale: ActionParam.PrimitiveType<'string'>;

    readonly recommendationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Processes the SiteRemediationOpsGovernor decision logic to produce a commit, hold, or escalate outcome, respecting human-approval interrupt constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeGovernanceDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeGovernanceDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Processes the SiteRemediationOpsGovernor decision logic to produce a commit, hold, or escalate outcome, respecting human-approval interrupt constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approvalRequired]
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorRationale
 * @param {ActionParam.PrimitiveType<"string">} [recommendationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeGovernanceDecision extends ActionDefinition<executeGovernanceDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeGovernanceDecision';
    description: 'Processes the SiteRemediationOpsGovernor decision logic to produce a commit, hold, or escalate outcome, respecting human-approval interrupt constraints.';
    displayName: 'Execute Governance Decision';
    modifiedEntities: {
      GovernanceDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: executeGovernanceDecision.ParamsDefinition;
    rid: 'ri.action.execute-governance-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-governance-decision';

    signatures: executeGovernanceDecision.Signatures;
  };
  apiName: 'executeGovernanceDecision';
  type: 'action';
  unsanitizedApiName: 'execute-governance-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeGovernanceDecision: executeGovernanceDecision = {
  apiName: 'executeGovernanceDecision',
  type: 'action',
  unsanitizedApiName: 'execute-governance-decision',
  osdkMetadata: $osdkMetadata,
};
