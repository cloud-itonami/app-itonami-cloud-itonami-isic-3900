import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RemediationPhase } from './RemediationPhase.js';
import type { AdvisoryRecommendation } from './AdvisoryRecommendation.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { WasteManagementCoordination } from './WasteManagementCoordination.js';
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

export namespace RemediationProgram {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'lastUpdated'
    | 'programId'
    | 'siteName'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advisories: AdvisoryRecommendation.ObjectSet;
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly phases: RemediationPhase.ObjectSet;
    readonly wasteCoordinations: WasteManagementCoordination.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgramId'
     */
    readonly programId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SiteName'
     */
    readonly siteName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RemediationProgram, RemediationProgram.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RemediationProgram.Props = keyof RemediationProgram.Props,
  > = $Osdk.Instance<RemediationProgram, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RemediationProgram.Props = keyof RemediationProgram.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RemediationProgram extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RemediationProgram';
  primaryKeyApiName: 'programId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RemediationProgram.ObjectSet;
    props: RemediationProgram.Props;
    linksType: RemediationProgram.Links;
    strictProps: RemediationProgram.StrictProps;
    requiredProps: 'programId';
    apiName: 'RemediationProgram';
    description: 'A contaminated-site remediation program record that aggregates all operational phases, advisory decisions, and governance outcomes for a single site cleanup effort.';
    displayName: 'Remediation Program';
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
      advisories: $ObjectMetadata.Link<AdvisoryRecommendation, true>;
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      phases: $ObjectMetadata.Link<RemediationPhase, true>;
      wasteCoordinations: $ObjectMetadata.Link<WasteManagementCoordination, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'programId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramId'
       */
      programId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteName'
       */
      siteName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.RemediationProgram';
    status: 'ACTIVE';
    titleProperty: 'programId';
    type: 'object';
    visibility: undefined;
  };
}

export const RemediationProgram = {
  type: 'object',
  apiName: 'RemediationProgram',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'programId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RemediationProgram',
  },
} satisfies RemediationProgram & { internalDoNotUseMetadata: { rid: string } } as RemediationProgram;
