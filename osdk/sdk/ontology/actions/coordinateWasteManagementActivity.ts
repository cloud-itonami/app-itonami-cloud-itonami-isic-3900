import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateWasteManagementActivity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityType: {
      displayName: 'ActivityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coordinationId: {
      displayName: 'CoordinationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardClassification: {
      displayName: 'HazardClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isBackOfficeOnly: {
      displayName: 'IsBackOfficeOnly';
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
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    volumeEstimate: {
      displayName: 'VolumeEstimate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Creates or updates a waste management coordination record for back-office planning of excavation, treatment, transport, or disposal activities.
   */
  export interface Params {
    readonly activityType: ActionParam.PrimitiveType<'string'>;

    readonly coordinationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardClassification: ActionParam.PrimitiveType<'string'>;

    readonly isBackOfficeOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly programId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeEstimate: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a waste management coordination record for back-office planning of excavation, treatment, transport, or disposal activities.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateWasteManagementActivity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateWasteManagementActivity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a waste management coordination record for back-office planning of excavation, treatment, transport, or disposal activities.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activityType
 * @param {ActionParam.PrimitiveType<"string">} coordinationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardClassification
 * @param {ActionParam.PrimitiveType<"boolean">} [isBackOfficeOnly]
 * @param {ActionParam.PrimitiveType<"string">} [programId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeEstimate
 */
export interface coordinateWasteManagementActivity extends ActionDefinition<coordinateWasteManagementActivity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateWasteManagementActivity';
    description: 'Creates or updates a waste management coordination record for back-office planning of excavation, treatment, transport, or disposal activities.';
    displayName: 'Coordinate Waste Management Activity';
    modifiedEntities: {
      WasteManagementCoordination: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateWasteManagementActivity.ParamsDefinition;
    rid: 'ri.action.coordinate-waste-management-activity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-waste-management-activity';

    signatures: coordinateWasteManagementActivity.Signatures;
  };
  apiName: 'coordinateWasteManagementActivity';
  type: 'action';
  unsanitizedApiName: 'coordinate-waste-management-activity';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateWasteManagementActivity: coordinateWasteManagementActivity = {
  apiName: 'coordinateWasteManagementActivity',
  type: 'action',
  unsanitizedApiName: 'coordinate-waste-management-activity',
  osdkMetadata: $osdkMetadata,
};
