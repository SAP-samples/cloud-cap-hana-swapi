// This is an automatically generated file. Please do not change its contents manually!
const { createEntityProxy } = require('./../_')
// service
const AICore = { name: 'AICore' }
module.exports = AICore
module.exports.AICore = AICore
// resourceGroups
module.exports.resourceGroup = createEntityProxy(['AICore', 'resourceGroups'], { target: { is_singular: true }, customProps: ["status"] })
module.exports.resourceGroups = createEntityProxy(['AICore', 'resourceGroups'], { target: { is_singular: false }})
// deployments
module.exports.deployment = createEntityProxy(['AICore', 'deployments'], { target: { is_singular: true }, customProps: ["status","targetStatus"] })
module.exports.deployments = createEntityProxy(['AICore', 'deployments'], { target: { is_singular: false }})
// configurations
module.exports.configuration = createEntityProxy(['AICore', 'configurations'], { target: { is_singular: true } })
module.exports.configurations = createEntityProxy(['AICore', 'configurations'], { target: { is_singular: false }})
// BckndResourceGroupLabel
module.exports.BckndResourceGroupLabel = createEntityProxy(['AICore', 'BckndResourceGroupLabel'], { target: { is_singular: true } })
module.exports.__Array_BckndResourceGroupLabel_ = createEntityProxy(['AICore', 'BckndResourceGroupLabel'], { target: { is_singular: false }})
// AiBackendDetails
module.exports.AiBackendDetails = createEntityProxy(['AICore', 'AiBackendDetails'], { target: { is_singular: true } })
module.exports.__Array_AiBackendDetails_ = createEntityProxy(['AICore', 'AiBackendDetails'], { target: { is_singular: false }})
// AiScalingDetails
module.exports.AiScalingDetails = createEntityProxy(['AICore', 'AiScalingDetails'], { target: { is_singular: true } })
module.exports.__Array_AiScalingDetails_ = createEntityProxy(['AICore', 'AiScalingDetails'], { target: { is_singular: false }})
// AiResourcesDetails
module.exports.AiResourcesDetails = createEntityProxy(['AICore', 'AiResourcesDetails'], { target: { is_singular: true } })
module.exports.__Array_AiResourcesDetails_ = createEntityProxy(['AICore', 'AiResourcesDetails'], { target: { is_singular: false }})
// AiDeploymentDetails
module.exports.AiDeploymentDetails = createEntityProxy(['AICore', 'AiDeploymentDetails'], { target: { is_singular: true } })
module.exports.__Array_AiDeploymentDetails_ = createEntityProxy(['AICore', 'AiDeploymentDetails'], { target: { is_singular: false }})
// ParameterArgumentBinding
module.exports.ParameterArgumentBinding = createEntityProxy(['AICore', 'ParameterArgumentBinding'], { target: { is_singular: true } })
module.exports.__Array_ParameterArgumentBinding_ = createEntityProxy(['AICore', 'ParameterArgumentBinding'], { target: { is_singular: false }})
// ArtifactArgumentBinding
module.exports.ArtifactArgumentBinding = createEntityProxy(['AICore', 'ArtifactArgumentBinding'], { target: { is_singular: true } })
module.exports.__Array_ArtifactArgumentBinding_ = createEntityProxy(['AICore', 'ArtifactArgumentBinding'], { target: { is_singular: false }})
// events
// actions
module.exports.fetchPredictions = 'fetchPredictions'
module.exports.predictRowColumns = 'predictRowColumns'
module.exports.resourceGroupForTenant = 'resourceGroupForTenant'
// enums
module.exports.resourceGroup.status ??= { PROVISIONED: "PROVISIONED", ERROR: "ERROR", PROVISIONING: "PROVISIONING" }
module.exports.deployment.status ??= { PENDING: "PENDING", RUNNING: "RUNNING", COMPLETED: "COMPLETED", DEAD: "DEAD", STOPPING: "STOPPING", STOPPED: "STOPPED", UNKNOWN: "UNKNOWN" }
module.exports.deployment.targetStatus ??= { running: "running", STOPPED: "STOPPED", deleted: "deleted" }
