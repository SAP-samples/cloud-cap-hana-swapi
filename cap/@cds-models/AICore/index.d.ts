// This is an automatically generated file. Please do not change its contents manually!
import * as __ from './../_';

export default class {
  static readonly fetchPredictions: typeof fetchPredictions;
  static readonly predictRowColumns: typeof predictRowColumns;
  /** Returns a resource group ID for a CDS tenant ID */
  static readonly resourceGroupForTenant: typeof resourceGroupForTenant;
}

export type BckndResourceGroupLabels = Array<BckndResourceGroupLabel>;
export type ParameterArgumentBindingList = Array<ParameterArgumentBinding>;
export type ArtifactArgumentBindingList = Array<ArtifactArgumentBinding>;
// enum
/** aggregated status of the onboarding process */
export const resourceGroup_status: {
  PROVISIONED: "PROVISIONED",
  ERROR: "ERROR",
  PROVISIONING: "PROVISIONING",
}
export type resourceGroup_status = "PROVISIONED" | "ERROR" | "PROVISIONING"

// enum
export const deployment_status: {
  PENDING: "PENDING",
  RUNNING: "RUNNING",
  COMPLETED: "COMPLETED",
  DEAD: "DEAD",
  STOPPING: "STOPPING",
  STOPPED: "STOPPED",
  UNKNOWN: "UNKNOWN",
}
export type deployment_status = "PENDING" | "RUNNING" | "COMPLETED" | "DEAD" | "STOPPING" | "STOPPED" | "UNKNOWN"

// enum
/** Deployment target status */
export const deployment_targetStatus: {
  running: "running",
  STOPPED: "STOPPED",
  deleted: "deleted",
}
export type deployment_targetStatus = "running" | "STOPPED" | "deleted"

// entity 'resourceGroup'
export declare function _resourceGroupAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    /** resource group id */
    resourceGroupId?: __.Key<string>
    /** tenant id */
    tenantId?: string | null
    /** zone id */
    zoneId?: string | null
    /** Timestamp of resource group creation */
    createdAt?: __.CdsTimestamp | null
    /** Arbitrary labels as meta information */
    labels?: Array<BckndResourceGroupLabel>
    /** aggregated status of the onboarding process */
    status?: resourceGroup_status | null
    /** status message */
    statusMessage?: string | null
    /** service plan */
    servicePlan?: string | null
  } & InstanceType<TBase>
    /** aggregated status of the onboarding process */
    status: typeof resourceGroup_status;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<resourceGroup>;
    readonly elements: __.ElementsOf<resourceGroup>;
    readonly actions: {
      rpt1DeploymentId:  {
        // positional
        /**
* Returns the deployment ID for RPT-1. If no RPT-1 deployment exists, creates one
* for the resource group
*/
(): string
        // named
        /**
* Returns the deployment ID for RPT-1. If no RPT-1 deployment exists, creates one
* for the resource group
*/
({}: globalThis.Record<never, never>): string
        // metadata (do not use)
        __parameters: globalThis.Record<never, never>, __returns: string, __self: resourceGroup
        kind: 'function'
      }
    };
};
export class resourceGroup extends _resourceGroupAspect(__.Entity) {
}
export class resourceGroups extends Array<resourceGroup> {
  $count?: number
}

// entity 'deployment'
export declare function _deploymentAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    /** ID of the deployment */
    id?: __.Key<string>
    deploymentUrl?: string | null
    /** ID of the configuration */
    configurationId?: string | null
    configurationName?: string | null
    /** ID of the executable */
    executableId?: string | null
    /** ID of the scenario */
    scenarioId?: string | null
    status?: deployment_status | null
    statusMessage?: string | null
    /** Deployment target status */
    targetStatus?: deployment_targetStatus | null
    /** Last operation applied to this deployment. */
    lastOperation?: string | null
    /**
    * configurationId that was running before a PATCH operation has modified the
    * configurationId of the deployment. This can be used for a manual rollback in
    * case the new configurationId results in a DEAD deployment
    */
    latestRunningConfigurationId?: string | null
    /**
    * Time to live for a deployment. Its value can be either null or a number followed
    * by the unit (any of following values, minutes(m|M), hours(h|H) or days(d|D))
    */
    ttl?: string | null
    /**
    * Detail information about a deployment (including predefined sections: `scaling`
    * and `resources`). JSON String representation of this object is limited to 5000
    * characters
    */
    /** Timestamp of resource creation */
    createdAt?: __.CdsTimestamp | null
    /** Timestamp of latest resource modification */
    modifiedAt?: __.CdsTimestamp | null
    /** Timestamp of job submitted */
    submissionTime?: __.CdsTimestamp | null
    /** Timestamp of job status changed to RUNNING */
    startTime?: __.CdsTimestamp | null
    /** Timestamp of job status changed to COMPLETED/DEAD/STOPPED */
    completionTime?: __.CdsTimestamp | null
    resourceGroup?: __.Association.to<resourceGroup> | null
  } & InstanceType<TBase>
    status: typeof deployment_status;
    /** Deployment target status */
    targetStatus: typeof deployment_targetStatus;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<deployment>;
    readonly elements: __.ElementsOf<deployment>;
    readonly actions: {
      stop:  {
        // positional
        (): any
        // named
        ({}: globalThis.Record<never, never>): any
        // metadata (do not use)
        __parameters: globalThis.Record<never, never>, __returns: any, __self: deployment
        kind: 'action'
      }
    };
};
/** Detailed data about a deployment */
export class deployment extends _deploymentAspect(__.Entity) {
}
/** Detailed data about a deployment */
export class deployments extends Array<deployment> {
  $count?: number
}

// entity 'configuration'
export declare function _configurationAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    /** Name of the configuration */
    name?: string | null
    /** ID of the executable */
    executableId?: string | null
    /** ID of the scenario */
    scenarioId?: string | null
    parameterBindings?: Array<ParameterArgumentBinding>
    inputArtifactBindings?: Array<ArtifactArgumentBinding>
    /** ID of the configuration */
    id?: __.Key<string>
    /** Timestamp of resource creation */
    createdAt?: __.CdsTimestamp | null
    resourceGroup?: __.Association.to<resourceGroup> | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<configuration>;
    readonly elements: __.ElementsOf<configuration>;
    readonly actions: globalThis.Record<never, never>;
};
export class configuration extends _configurationAspect(__.Entity) {
}
export class configurations extends Array<configuration> {
  $count?: number
}

// entity 'BckndResourceGroupLabel'
export declare function _BckndResourceGroupLabelAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    key?: string | null
    value?: string | null
  } & InstanceType<TBase>
    readonly kind: 'type';
    readonly keys: __.KeysOf<BckndResourceGroupLabel>;
    readonly elements: __.ElementsOf<BckndResourceGroupLabel>;
    readonly actions: globalThis.Record<never, never>;
};
export class BckndResourceGroupLabel extends _BckndResourceGroupLabelAspect(__.Entity) {
}

// entity 'AiBackendDetails'
export declare function _AiBackendDetailsAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
  } & InstanceType<TBase>
    readonly kind: 'type';
    readonly keys: __.KeysOf<AiBackendDetails>;
    readonly elements: __.ElementsOf<AiBackendDetails>;
    readonly actions: globalThis.Record<never, never>;
};
/** backend-specific details of the deployment */
export class AiBackendDetails extends _AiBackendDetailsAspect(__.Entity) {
}

// entity 'AiScalingDetails'
export declare function _AiScalingDetailsAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    /** backend-specific details of the deployment */
    backendDetails?: AiBackendDetails | null
  } & InstanceType<TBase>
    readonly kind: 'type';
    readonly keys: __.KeysOf<AiScalingDetails>;
    readonly elements: __.ElementsOf<AiScalingDetails>;
    readonly actions: globalThis.Record<never, never>;
};
/** Scaling details of a deployment */
export class AiScalingDetails extends _AiScalingDetailsAspect(__.Entity) {
}

// entity 'AiResourcesDetails'
export declare function _AiResourcesDetailsAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    /** backend-specific details of the deployment */
    backendDetails?: AiBackendDetails | null
  } & InstanceType<TBase>
    readonly kind: 'type';
    readonly keys: __.KeysOf<AiResourcesDetails>;
    readonly elements: __.ElementsOf<AiResourcesDetails>;
    readonly actions: globalThis.Record<never, never>;
};
/** Resources details of a deployment */
export class AiResourcesDetails extends _AiResourcesDetailsAspect(__.Entity) {
}

// entity 'AiDeploymentDetails'
export declare function _AiDeploymentDetailsAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    /** Scaling details of a deployment */
    scaling?: AiScalingDetails | null
    /** Resources details of a deployment */
    resources?: AiResourcesDetails | null
  } & InstanceType<TBase>
    readonly kind: 'type';
    readonly keys: __.KeysOf<AiDeploymentDetails>;
    readonly elements: __.ElementsOf<AiDeploymentDetails>;
    readonly actions: globalThis.Record<never, never>;
};
/**
* Detail information about a deployment (including predefined sections: `scaling`
* and `resources`). JSON String representation of this object is limited to 5000
* characters
*/
export class AiDeploymentDetails extends _AiDeploymentDetailsAspect(__.Entity) {
}

// entity 'ParameterArgumentBinding'
export declare function _ParameterArgumentBindingAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    key?: string | null
    value?: string | null
  } & InstanceType<TBase>
    readonly kind: 'type';
    readonly keys: __.KeysOf<ParameterArgumentBinding>;
    readonly elements: __.ElementsOf<ParameterArgumentBinding>;
    readonly actions: globalThis.Record<never, never>;
};
/** Required for execution. Result of activation */
export class ParameterArgumentBinding extends _ParameterArgumentBindingAspect(__.Entity) {
}

// entity 'ArtifactArgumentBinding'
export declare function _ArtifactArgumentBindingAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    key?: string | null
    /** ID of the artifact */
    artifactId?: string | null
  } & InstanceType<TBase>
    readonly kind: 'type';
    readonly keys: __.KeysOf<ArtifactArgumentBinding>;
    readonly elements: __.ElementsOf<ArtifactArgumentBinding>;
    readonly actions: globalThis.Record<never, never>;
};
/** Required for execution. Result of activation */
export class ArtifactArgumentBinding extends _ArtifactArgumentBindingAspect(__.Entity) {
}


export declare const fetchPredictions:  {
  // positional
  (predictionColumns: Array<string>, 
/** CDS Entity name used for the data schema parameter for RPT-1 */entity: string | null, rows: Array<__.CdsMap>): void | null
  // named
  ({predictionColumns, entity, rows}: {predictionColumns?: Array<string>, 
/** CDS Entity name used for the data schema parameter for RPT-1 */entity?: string | null, rows?: Array<__.CdsMap>}): void | null
  // metadata (do not use)
  __parameters: {predictionColumns?: Array<string>, 
/** CDS Entity name used for the data schema parameter for RPT-1 */entity?: string | null, rows?: Array<__.CdsMap>}, __returns: void | null, __self: never
  kind: 'action'
}

export declare const predictRowColumns:  {
  // positional
  (prediction_config: {   target_columns?: Array<{   name?: string | null,   prediction_placeholder?: string | null,   task_type?: string | null, }>, } | null, index_column: string | null, rows: Array<__.CdsMap>): void | null
  // named
  ({prediction_config, index_column, rows}: {prediction_config?: {   target_columns?: Array<{   name?: string | null,   prediction_placeholder?: string | null,   task_type?: string | null, }>, } | null, index_column?: string | null, rows?: Array<__.CdsMap>}): void | null
  // metadata (do not use)
  __parameters: {prediction_config?: {   target_columns?: Array<{   name?: string | null,   prediction_placeholder?: string | null,   task_type?: string | null, }>, } | null, index_column?: string | null, rows?: Array<__.CdsMap>}, __returns: void | null, __self: never
  kind: 'action'
}
/** Returns a resource group ID for a CDS tenant ID */
export declare const resourceGroupForTenant:  {
  // positional
  /** Returns a resource group ID for a CDS tenant ID */
(tenant: string | null): globalThis.Promise<string | null> | string | null
  // named
  /** Returns a resource group ID for a CDS tenant ID */
({tenant}: {tenant?: string | null}): globalThis.Promise<string | null> | string | null
  // metadata (do not use)
  __parameters: {tenant?: string | null}, __returns: globalThis.Promise<string | null> | string | null, __self: never
  kind: 'function'
}