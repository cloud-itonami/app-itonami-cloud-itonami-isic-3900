import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisoryRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisoryText: {
      displayName: 'AdvisoryText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    programId: {
      displayName: 'ProgramId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recommendationId: {
      displayName: 'RecommendationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Invokes the RemediationOpsAdvisor to produce an advisory recommendation based on current program state, risk assessments, and historical data.
   */
  export interface Params {
    readonly advisoryText: ActionParam.PrimitiveType<'string'>;

    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly programId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recommendationId: ActionParam.PrimitiveType<'string'>;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the RemediationOpsAdvisor to produce an advisory recommendation based on current program state, risk assessments, and historical data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisoryRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisoryRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the RemediationOpsAdvisor to produce an advisory recommendation based on current program state, risk assessments, and historical data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisoryText
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [programId]
 * @param {ActionParam.PrimitiveType<"string">} recommendationId
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisoryRecommendation extends ActionDefinition<generateAdvisoryRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisoryRecommendation';
    description: 'Invokes the RemediationOpsAdvisor to produce an advisory recommendation based on current program state, risk assessments, and historical data.';
    displayName: 'Generate Advisory Recommendation';
    modifiedEntities: {
      AdvisoryRecommendation: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisoryRecommendation.ParamsDefinition;
    rid: 'ri.action.generate-advisory-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisory-recommendation';

    signatures: generateAdvisoryRecommendation.Signatures;
  };
  apiName: 'generateAdvisoryRecommendation';
  type: 'action';
  unsanitizedApiName: 'generate-advisory-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisoryRecommendation: generateAdvisoryRecommendation = {
  apiName: 'generateAdvisoryRecommendation',
  type: 'action',
  unsanitizedApiName: 'generate-advisory-recommendation',
  osdkMetadata: $osdkMetadata,
};
