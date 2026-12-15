import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RemediationProgram } from './RemediationProgram.js';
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

export namespace WasteManagementCoordination {
  export type PropertyKeys =
    | 'activityType'
    | 'coordinationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazardClassification'
    | 'isBackOfficeOnly'
    | 'programId'
    | 'scheduledDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeEstimate';

  export interface Links {
    readonly program: $SingleLinkAccessor<RemediationProgram>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActivityType'
     */
    readonly activityType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoordinationId'
     */
    readonly coordinationId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HazardClassification'
     */
    readonly hazardClassification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBackOfficeOnly'
     */
    readonly isBackOfficeOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgramId'
     */
    readonly programId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'VolumeEstimate'
     */
    readonly volumeEstimate: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WasteManagementCoordination, WasteManagementCoordination.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasteManagementCoordination.Props = keyof WasteManagementCoordination.Props,
  > = $Osdk.Instance<WasteManagementCoordination, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasteManagementCoordination.Props = keyof WasteManagementCoordination.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WasteManagementCoordination extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WasteManagementCoordination';
  primaryKeyApiName: 'coordinationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WasteManagementCoordination.ObjectSet;
    props: WasteManagementCoordination.Props;
    linksType: WasteManagementCoordination.Links;
    strictProps: WasteManagementCoordination.StrictProps;
    requiredProps: 'coordinationId';
    apiName: 'WasteManagementCoordination';
    description: 'A coordination record for waste management activities associated with the remediation program, tracking soil excavation, treatment, and disposal logistics without direct equipment';
    displayName: 'Waste Management Coordination';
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
      program: $ObjectMetadata.Link<RemediationProgram, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'coordinationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActivityType'
       */
      activityType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoordinationId'
       */
      coordinationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HazardClassification'
       */
      hazardClassification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBackOfficeOnly'
       */
      isBackOfficeOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramId'
       */
      programId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'VolumeEstimate'
       */
      volumeEstimate: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.WasteManagementCoordination';
    status: 'ACTIVE';
    titleProperty: 'coordinationId';
    type: 'object';
    visibility: undefined;
  };
}

export const WasteManagementCoordination = {
  type: 'object',
  apiName: 'WasteManagementCoordination',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'coordinationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WasteManagementCoordination',
  },
} satisfies WasteManagementCoordination & { internalDoNotUseMetadata: { rid: string } } as WasteManagementCoordination;
