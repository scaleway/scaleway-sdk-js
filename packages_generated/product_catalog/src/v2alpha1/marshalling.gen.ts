// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  PublicCatalogProductPropertiesHardwareCPUPhysical,
  PublicCatalogProductPropertiesHardwareCPUVirtual,
  PublicCatalogProductPropertiesApacheKafkaNodeType,
  PublicCatalogProductPropertiesApacheKafkaStorageType,
  PublicCatalogProductPropertiesBlockStorageSnapshotType,
  PublicCatalogProductPropertiesBlockStorageVolumeType,
  PublicCatalogProductPropertiesHardwareCPU,
  PublicCatalogProductPropertiesHardwareGPU,
  PublicCatalogProductPropertiesHardwareNetwork,
  PublicCatalogProductPropertiesHardwareRAM,
  PublicCatalogProductPropertiesHardwareStorage,
  PublicCatalogProductPropertiesKubernetesKapsuleControlPlaneType,
  PublicCatalogProductPropertiesKubernetesKosmosControlPlaneType,
  PublicCatalogProductPropertiesKubernetesKosmosNodeType,
  PublicCatalogProductPropertiesLoadBalancerIPV4Type,
  PublicCatalogProductPropertiesLoadBalancerNodeType,
  PublicCatalogProductPropertiesManagedInferenceManagedInferenceCustomModelStorage,
  PublicCatalogProductPropertiesManagedInferenceManagedInferenceDeployment,
  PublicCatalogProductPropertiesManagedMongoDBManagementType,
  PublicCatalogProductPropertiesManagedMongoDBNodeType,
  PublicCatalogProductPropertiesManagedMongoDBStorageType,
  PublicCatalogProductPropertiesManagedRelationalDatabaseManagementType,
  PublicCatalogProductPropertiesManagedRelationalDatabaseMultiAzType,
  PublicCatalogProductPropertiesManagedRelationalDatabaseNodeType,
  PublicCatalogProductPropertiesManagedRelationalDatabaseStorageType,
  PublicCatalogProductPropertiesObjectStorageClassType,
  PublicCatalogProductPropertiesObjectStorageInternetTrafficType,
  PublicCatalogProductPropertiesObjectStorageRegionTrafficType,
  PublicCatalogProductPropertiesObjectStorageRestoreType,
  PublicCatalogProductPropertiesServerlessContainersCPUType,
  PublicCatalogProductPropertiesServerlessContainersMemoryType,
  PublicCatalogProductPropertiesServerlessFunctionsConsumptionType,
  PublicCatalogProductPropertiesServerlessFunctionsFreeTierType,
  PublicCatalogProductPropertiesServerlessFunctionsProvisionType,
  PublicCatalogProductPropertiesServerlessFunctionsRequestType,
  PublicCatalogProductPropertiesServerlessFunctionsRuntimeResource,
  PublicCatalogProductPropertiesServerlessJobsCPUType,
  PublicCatalogProductPropertiesServerlessJobsMemoryType,
  PublicCatalogProductPropertiesApacheKafka,
  PublicCatalogProductPropertiesAppleSilicon,
  PublicCatalogProductPropertiesBlockStorage,
  PublicCatalogProductPropertiesCockpit,
  PublicCatalogProductPropertiesDedibox,
  PublicCatalogProductPropertiesElasticMetal,
  PublicCatalogProductPropertiesFileStorage,
  PublicCatalogProductPropertiesGenerativeApis,
  PublicCatalogProductPropertiesHardware,
  PublicCatalogProductPropertiesInstance,
  PublicCatalogProductPropertiesInstanceLocalSSDSnapshot,
  PublicCatalogProductPropertiesInstanceLocalSSDStorage,
  PublicCatalogProductPropertiesKeyManager,
  PublicCatalogProductPropertiesKubernetes,
  PublicCatalogProductPropertiesLoadBalancer,
  PublicCatalogProductPropertiesManagedInference,
  PublicCatalogProductPropertiesManagedMongoDB,
  PublicCatalogProductPropertiesManagedRedisDatabase,
  PublicCatalogProductPropertiesManagedRelationalDatabase,
  PublicCatalogProductPropertiesObjectStorage,
  PublicCatalogProductPropertiesOpenSearch,
  PublicCatalogProductPropertiesSecretManager,
  PublicCatalogProductPropertiesServerlessContainers,
  PublicCatalogProductPropertiesServerlessFunctions,
  PublicCatalogProductPropertiesServerlessJobs,
  PublicCatalogProductPropertiesServerlessSqlDatabase,
  PublicCatalogProductPropertiesSupportPlan,
  PublicCatalogProductEnvironmentalImpactEstimation,
  PublicCatalogProductLocality,
  PublicCatalogProductPrice,
  PublicCatalogProductProperties,
  PublicCatalogProductUnitOfMeasure,
  PublicCatalogProduct,
  ListPublicCatalogProductsResponse,
} from './types.gen.js'

const unmarshalPublicCatalogProductPropertiesHardwareCPUPhysical = (data: unknown): PublicCatalogProductPropertiesHardwareCPUPhysical => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesHardwareCPUPhysical' failed as data isn't a dictionary.`,
    )
  }

  return {
    benchmark: data.benchmark,
    coresPerSocket: data.cores_per_socket,
    frequency: data.frequency,
    sockets: data.sockets,
    threadsPerCore: data.threads_per_core,
  } as PublicCatalogProductPropertiesHardwareCPUPhysical
}

const unmarshalPublicCatalogProductPropertiesHardwareCPUVirtual = (data: unknown): PublicCatalogProductPropertiesHardwareCPUVirtual => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesHardwareCPUVirtual' failed as data isn't a dictionary.`,
    )
  }

  return {
    count: data.count,
  } as PublicCatalogProductPropertiesHardwareCPUVirtual
}

const unmarshalPublicCatalogProductPropertiesApacheKafkaNodeType = (data: unknown): PublicCatalogProductPropertiesApacheKafkaNodeType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesApacheKafkaNodeType' failed as data isn't a dictionary.`,
    )
  }

  return {
    isMultiAz: data.is_multi_az,
    memorySize: data.memory_size,
    vcpuCount: data.vcpu_count,
    versions: data.versions,
  } as PublicCatalogProductPropertiesApacheKafkaNodeType
}

const unmarshalPublicCatalogProductPropertiesApacheKafkaStorageType = (data: unknown): PublicCatalogProductPropertiesApacheKafkaStorageType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesApacheKafkaStorageType' failed as data isn't a dictionary.`,
    )
  }

  return {
    isMultiAz: data.is_multi_az,
    maxSize: data.max_size,
    minSize: data.min_size,
    type: data.type,
  } as PublicCatalogProductPropertiesApacheKafkaStorageType
}

const unmarshalPublicCatalogProductPropertiesBlockStorageSnapshotType = (data: unknown): PublicCatalogProductPropertiesBlockStorageSnapshotType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesBlockStorageSnapshotType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesBlockStorageSnapshotType
}

const unmarshalPublicCatalogProductPropertiesBlockStorageVolumeType = (data: unknown): PublicCatalogProductPropertiesBlockStorageVolumeType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesBlockStorageVolumeType' failed as data isn't a dictionary.`,
    )
  }

  return {
    maxSize: data.max_size,
    minSize: data.min_size,
  } as PublicCatalogProductPropertiesBlockStorageVolumeType
}

const unmarshalPublicCatalogProductPropertiesHardwareCPU = (data: unknown): PublicCatalogProductPropertiesHardwareCPU => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesHardwareCPU' failed as data isn't a dictionary.`,
    )
  }

  return {
    arch: data.arch,
    description: data.description,
    physical: data.physical ? unmarshalPublicCatalogProductPropertiesHardwareCPUPhysical(data.physical) : null,
    shared: data.shared,
    threads: data.threads,
    type: data.type,
    virtual: data.virtual ? unmarshalPublicCatalogProductPropertiesHardwareCPUVirtual(data.virtual) : null,
  } as PublicCatalogProductPropertiesHardwareCPU
}

const unmarshalPublicCatalogProductPropertiesHardwareGPU = (data: unknown): PublicCatalogProductPropertiesHardwareGPU => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesHardwareGPU' failed as data isn't a dictionary.`,
    )
  }

  return {
    count: data.count,
    description: data.description,
    type: data.type,
  } as PublicCatalogProductPropertiesHardwareGPU
}

const unmarshalPublicCatalogProductPropertiesHardwareNetwork = (data: unknown): PublicCatalogProductPropertiesHardwareNetwork => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesHardwareNetwork' failed as data isn't a dictionary.`,
    )
  }

  return {
    description: data.description,
    internalBandwidth: data.internal_bandwidth,
    maxPublicBandwidth: data.max_public_bandwidth,
    publicBandwidth: data.public_bandwidth,
  } as PublicCatalogProductPropertiesHardwareNetwork
}

const unmarshalPublicCatalogProductPropertiesHardwareRAM = (data: unknown): PublicCatalogProductPropertiesHardwareRAM => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesHardwareRAM' failed as data isn't a dictionary.`,
    )
  }

  return {
    description: data.description,
    eccType: data.ecc_type ? data.ecc_type : null,
    size: data.size,
    type: data.type,
  } as PublicCatalogProductPropertiesHardwareRAM
}

const unmarshalPublicCatalogProductPropertiesHardwareStorage = (data: unknown): PublicCatalogProductPropertiesHardwareStorage => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesHardwareStorage' failed as data isn't a dictionary.`,
    )
  }

  return {
    description: data.description,
    total: data.total,
  } as PublicCatalogProductPropertiesHardwareStorage
}

const unmarshalPublicCatalogProductPropertiesKubernetesKapsuleControlPlaneType = (data: unknown): PublicCatalogProductPropertiesKubernetesKapsuleControlPlaneType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesKubernetesKapsuleControlPlaneType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesKubernetesKapsuleControlPlaneType
}

const unmarshalPublicCatalogProductPropertiesKubernetesKosmosControlPlaneType = (data: unknown): PublicCatalogProductPropertiesKubernetesKosmosControlPlaneType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesKubernetesKosmosControlPlaneType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesKubernetesKosmosControlPlaneType
}

const unmarshalPublicCatalogProductPropertiesKubernetesKosmosNodeType = (data: unknown): PublicCatalogProductPropertiesKubernetesKosmosNodeType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesKubernetesKosmosNodeType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesKubernetesKosmosNodeType
}

const unmarshalPublicCatalogProductPropertiesLoadBalancerIPV4Type = (data: unknown): PublicCatalogProductPropertiesLoadBalancerIPV4Type => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesLoadBalancerIPV4Type' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesLoadBalancerIPV4Type
}

const unmarshalPublicCatalogProductPropertiesLoadBalancerNodeType = (data: unknown): PublicCatalogProductPropertiesLoadBalancerNodeType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesLoadBalancerNodeType' failed as data isn't a dictionary.`,
    )
  }

  return {
    bandwidth: data.bandwidth,
    multiCloudProvider: data.multi_cloud_provider,
    offerId: data.offer_id,
  } as PublicCatalogProductPropertiesLoadBalancerNodeType
}

const unmarshalPublicCatalogProductPropertiesManagedInferenceManagedInferenceCustomModelStorage = (data: unknown): PublicCatalogProductPropertiesManagedInferenceManagedInferenceCustomModelStorage => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedInferenceManagedInferenceCustomModelStorage' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesManagedInferenceManagedInferenceCustomModelStorage
}

const unmarshalPublicCatalogProductPropertiesManagedInferenceManagedInferenceDeployment = (data: unknown): PublicCatalogProductPropertiesManagedInferenceManagedInferenceDeployment => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedInferenceManagedInferenceDeployment' failed as data isn't a dictionary.`,
    )
  }

  return {
    instanceGpuName: data.instance_gpu_name,
  } as PublicCatalogProductPropertiesManagedInferenceManagedInferenceDeployment
}

const unmarshalPublicCatalogProductPropertiesManagedMongoDBManagementType = (data: unknown): PublicCatalogProductPropertiesManagedMongoDBManagementType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedMongoDBManagementType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesManagedMongoDBManagementType
}

const unmarshalPublicCatalogProductPropertiesManagedMongoDBNodeType = (data: unknown): PublicCatalogProductPropertiesManagedMongoDBNodeType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedMongoDBNodeType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesManagedMongoDBNodeType
}

const unmarshalPublicCatalogProductPropertiesManagedMongoDBStorageType = (data: unknown): PublicCatalogProductPropertiesManagedMongoDBStorageType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedMongoDBStorageType' failed as data isn't a dictionary.`,
    )
  }

  return {
    storageClass: data.storage_class,
  } as PublicCatalogProductPropertiesManagedMongoDBStorageType
}

const unmarshalPublicCatalogProductPropertiesManagedRelationalDatabaseManagementType = (data: unknown): PublicCatalogProductPropertiesManagedRelationalDatabaseManagementType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedRelationalDatabaseManagementType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesManagedRelationalDatabaseManagementType
}

const unmarshalPublicCatalogProductPropertiesManagedRelationalDatabaseMultiAzType = (data: unknown): PublicCatalogProductPropertiesManagedRelationalDatabaseMultiAzType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedRelationalDatabaseMultiAzType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesManagedRelationalDatabaseMultiAzType
}

const unmarshalPublicCatalogProductPropertiesManagedRelationalDatabaseNodeType = (data: unknown): PublicCatalogProductPropertiesManagedRelationalDatabaseNodeType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedRelationalDatabaseNodeType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesManagedRelationalDatabaseNodeType
}

const unmarshalPublicCatalogProductPropertiesManagedRelationalDatabaseStorageType = (data: unknown): PublicCatalogProductPropertiesManagedRelationalDatabaseStorageType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedRelationalDatabaseStorageType' failed as data isn't a dictionary.`,
    )
  }

  return {
    storageClass: data.storage_class,
  } as PublicCatalogProductPropertiesManagedRelationalDatabaseStorageType
}

const unmarshalPublicCatalogProductPropertiesObjectStorageClassType = (data: unknown): PublicCatalogProductPropertiesObjectStorageClassType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesObjectStorageClassType' failed as data isn't a dictionary.`,
    )
  }

  return {
    storageClass: data.storage_class,
  } as PublicCatalogProductPropertiesObjectStorageClassType
}

const unmarshalPublicCatalogProductPropertiesObjectStorageInternetTrafficType = (data: unknown): PublicCatalogProductPropertiesObjectStorageInternetTrafficType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesObjectStorageInternetTrafficType' failed as data isn't a dictionary.`,
    )
  }

  return {
    trafficType: data.traffic_type,
  } as PublicCatalogProductPropertiesObjectStorageInternetTrafficType
}

const unmarshalPublicCatalogProductPropertiesObjectStorageRegionTrafficType = (data: unknown): PublicCatalogProductPropertiesObjectStorageRegionTrafficType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesObjectStorageRegionTrafficType' failed as data isn't a dictionary.`,
    )
  }

  return {
    regionDestination: data.region_destination,
  } as PublicCatalogProductPropertiesObjectStorageRegionTrafficType
}

const unmarshalPublicCatalogProductPropertiesObjectStorageRestoreType = (data: unknown): PublicCatalogProductPropertiesObjectStorageRestoreType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesObjectStorageRestoreType' failed as data isn't a dictionary.`,
    )
  }

  return {
    restoreType: data.restore_type,
  } as PublicCatalogProductPropertiesObjectStorageRestoreType
}

const unmarshalPublicCatalogProductPropertiesServerlessContainersCPUType = (data: unknown): PublicCatalogProductPropertiesServerlessContainersCPUType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessContainersCPUType' failed as data isn't a dictionary.`,
    )
  }

  return {
    mvcpuCounts: data.mvcpu_counts,
  } as PublicCatalogProductPropertiesServerlessContainersCPUType
}

const unmarshalPublicCatalogProductPropertiesServerlessContainersMemoryType = (data: unknown): PublicCatalogProductPropertiesServerlessContainersMemoryType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessContainersMemoryType' failed as data isn't a dictionary.`,
    )
  }

  return {
    sizes: data.sizes,
  } as PublicCatalogProductPropertiesServerlessContainersMemoryType
}

const unmarshalPublicCatalogProductPropertiesServerlessFunctionsConsumptionType = (data: unknown): PublicCatalogProductPropertiesServerlessFunctionsConsumptionType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessFunctionsConsumptionType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesServerlessFunctionsConsumptionType
}

const unmarshalPublicCatalogProductPropertiesServerlessFunctionsFreeTierType = (data: unknown): PublicCatalogProductPropertiesServerlessFunctionsFreeTierType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessFunctionsFreeTierType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesServerlessFunctionsFreeTierType
}

const unmarshalPublicCatalogProductPropertiesServerlessFunctionsProvisionType = (data: unknown): PublicCatalogProductPropertiesServerlessFunctionsProvisionType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessFunctionsProvisionType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesServerlessFunctionsProvisionType
}

const unmarshalPublicCatalogProductPropertiesServerlessFunctionsRequestType = (data: unknown): PublicCatalogProductPropertiesServerlessFunctionsRequestType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessFunctionsRequestType' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesServerlessFunctionsRequestType
}

const unmarshalPublicCatalogProductPropertiesServerlessFunctionsRuntimeResource = (data: unknown): PublicCatalogProductPropertiesServerlessFunctionsRuntimeResource => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessFunctionsRuntimeResource' failed as data isn't a dictionary.`,
    )
  }

  return {
    memorySize: data.memory_size,
    mvcpuCount: data.mvcpu_count,
  } as PublicCatalogProductPropertiesServerlessFunctionsRuntimeResource
}

const unmarshalPublicCatalogProductPropertiesServerlessJobsCPUType = (data: unknown): PublicCatalogProductPropertiesServerlessJobsCPUType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessJobsCPUType' failed as data isn't a dictionary.`,
    )
  }

  return {
    mvcpuCounts: data.mvcpu_counts,
  } as PublicCatalogProductPropertiesServerlessJobsCPUType
}

const unmarshalPublicCatalogProductPropertiesServerlessJobsMemoryType = (data: unknown): PublicCatalogProductPropertiesServerlessJobsMemoryType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessJobsMemoryType' failed as data isn't a dictionary.`,
    )
  }

  return {
    sizes: data.sizes,
  } as PublicCatalogProductPropertiesServerlessJobsMemoryType
}

const unmarshalPublicCatalogProductPropertiesApacheKafka = (data: unknown): PublicCatalogProductPropertiesApacheKafka => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesApacheKafka' failed as data isn't a dictionary.`,
    )
  }

  return {
    node: data.node ? unmarshalPublicCatalogProductPropertiesApacheKafkaNodeType(data.node) : null,
    storage: data.storage ? unmarshalPublicCatalogProductPropertiesApacheKafkaStorageType(data.storage) : null,
  } as PublicCatalogProductPropertiesApacheKafka
}

const unmarshalPublicCatalogProductPropertiesAppleSilicon = (data: unknown): PublicCatalogProductPropertiesAppleSilicon => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesAppleSilicon' failed as data isn't a dictionary.`,
    )
  }

  return {
    range: data.range,
    serverType: data.server_type,
  } as PublicCatalogProductPropertiesAppleSilicon
}

const unmarshalPublicCatalogProductPropertiesBlockStorage = (data: unknown): PublicCatalogProductPropertiesBlockStorage => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesBlockStorage' failed as data isn't a dictionary.`,
    )
  }

  return {
    maxVolumeSize: data.max_volume_size ?? null,
    minVolumeSize: data.min_volume_size ?? null,
    snapshot: data.snapshot ? unmarshalPublicCatalogProductPropertiesBlockStorageSnapshotType(data.snapshot) : null,
    volume: data.volume ? unmarshalPublicCatalogProductPropertiesBlockStorageVolumeType(data.volume) : null,
  } as PublicCatalogProductPropertiesBlockStorage
}

const unmarshalPublicCatalogProductPropertiesCockpit = (data: unknown): PublicCatalogProductPropertiesCockpit => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesCockpit' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesCockpit
}

const unmarshalPublicCatalogProductPropertiesDedibox = (data: unknown): PublicCatalogProductPropertiesDedibox => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesDedibox' failed as data isn't a dictionary.`,
    )
  }

  return {
    offerId: data.offer_id,
    range: data.range,
  } as PublicCatalogProductPropertiesDedibox
}

const unmarshalPublicCatalogProductPropertiesElasticMetal = (data: unknown): PublicCatalogProductPropertiesElasticMetal => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesElasticMetal' failed as data isn't a dictionary.`,
    )
  }

  return {
    offerId: data.offer_id,
    range: data.range,
  } as PublicCatalogProductPropertiesElasticMetal
}

const unmarshalPublicCatalogProductPropertiesFileStorage = (data: unknown): PublicCatalogProductPropertiesFileStorage => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesFileStorage' failed as data isn't a dictionary.`,
    )
  }

  return {
    maxSize: data.max_size,
    minSize: data.min_size,
  } as PublicCatalogProductPropertiesFileStorage
}

const unmarshalPublicCatalogProductPropertiesGenerativeApis = (data: unknown): PublicCatalogProductPropertiesGenerativeApis => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesGenerativeApis' failed as data isn't a dictionary.`,
    )
  }

  return {
    consumptionMode: data.consumption_mode,
    defaultReasoningValue: data.default_reasoning_value ?? null,
    providerName: data.provider_name,
    reasoning: data.reasoning,
    supportedApis: data.supported_apis,
    supportedReasoningValues: data.supported_reasoning_values,
    tasks: data.tasks,
    tokenType: data.token_type,
  } as PublicCatalogProductPropertiesGenerativeApis
}

const unmarshalPublicCatalogProductPropertiesHardware = (data: unknown): PublicCatalogProductPropertiesHardware => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesHardware' failed as data isn't a dictionary.`,
    )
  }

  return {
    cpu: data.cpu ? unmarshalPublicCatalogProductPropertiesHardwareCPU(data.cpu) : null,
    gpu: data.gpu ? unmarshalPublicCatalogProductPropertiesHardwareGPU(data.gpu) : null,
    network: data.network ? unmarshalPublicCatalogProductPropertiesHardwareNetwork(data.network) : null,
    ram: data.ram ? unmarshalPublicCatalogProductPropertiesHardwareRAM(data.ram) : null,
    storage: data.storage ? unmarshalPublicCatalogProductPropertiesHardwareStorage(data.storage) : null,
  } as PublicCatalogProductPropertiesHardware
}

const unmarshalPublicCatalogProductPropertiesInstance = (data: unknown): PublicCatalogProductPropertiesInstance => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesInstance' failed as data isn't a dictionary.`,
    )
  }

  return {
    offerId: data.offer_id,
    range: data.range,
    recommendedReplacementOfferIds: data.recommended_replacement_offer_ids,
  } as PublicCatalogProductPropertiesInstance
}

const unmarshalPublicCatalogProductPropertiesInstanceLocalSSDSnapshot = (data: unknown): PublicCatalogProductPropertiesInstanceLocalSSDSnapshot => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesInstanceLocalSSDSnapshot' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesInstanceLocalSSDSnapshot
}

const unmarshalPublicCatalogProductPropertiesInstanceLocalSSDStorage = (data: unknown): PublicCatalogProductPropertiesInstanceLocalSSDStorage => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesInstanceLocalSSDStorage' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesInstanceLocalSSDStorage
}

const unmarshalPublicCatalogProductPropertiesKeyManager = (data: unknown): PublicCatalogProductPropertiesKeyManager => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesKeyManager' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesKeyManager
}

const unmarshalPublicCatalogProductPropertiesKubernetes = (data: unknown): PublicCatalogProductPropertiesKubernetes => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesKubernetes' failed as data isn't a dictionary.`,
    )
  }

  return {
    kapsuleControlPlane: data.kapsule_control_plane ? unmarshalPublicCatalogProductPropertiesKubernetesKapsuleControlPlaneType(data.kapsule_control_plane) : null,
    kosmosControlPlane: data.kosmos_control_plane ? unmarshalPublicCatalogProductPropertiesKubernetesKosmosControlPlaneType(data.kosmos_control_plane) : null,
    kosmosNode: data.kosmos_node ? unmarshalPublicCatalogProductPropertiesKubernetesKosmosNodeType(data.kosmos_node) : null,
  } as PublicCatalogProductPropertiesKubernetes
}

const unmarshalPublicCatalogProductPropertiesLoadBalancer = (data: unknown): PublicCatalogProductPropertiesLoadBalancer => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesLoadBalancer' failed as data isn't a dictionary.`,
    )
  }

  return {
    ipv4: data.ipv4 ? unmarshalPublicCatalogProductPropertiesLoadBalancerIPV4Type(data.ipv4) : null,
    node: data.node ? unmarshalPublicCatalogProductPropertiesLoadBalancerNodeType(data.node) : null,
  } as PublicCatalogProductPropertiesLoadBalancer
}

const unmarshalPublicCatalogProductPropertiesManagedInference = (data: unknown): PublicCatalogProductPropertiesManagedInference => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedInference' failed as data isn't a dictionary.`,
    )
  }

  return {
    customModelStorage: data.custom_model_storage ? unmarshalPublicCatalogProductPropertiesManagedInferenceManagedInferenceCustomModelStorage(data.custom_model_storage) : null,
    deployment: data.deployment ? unmarshalPublicCatalogProductPropertiesManagedInferenceManagedInferenceDeployment(data.deployment) : null,
    instanceGpuName: data.instance_gpu_name,
  } as PublicCatalogProductPropertiesManagedInference
}

const unmarshalPublicCatalogProductPropertiesManagedMongoDB = (data: unknown): PublicCatalogProductPropertiesManagedMongoDB => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedMongoDB' failed as data isn't a dictionary.`,
    )
  }

  return {
    management: data.management ? unmarshalPublicCatalogProductPropertiesManagedMongoDBManagementType(data.management) : null,
    node: data.node ? unmarshalPublicCatalogProductPropertiesManagedMongoDBNodeType(data.node) : null,
    storage: data.storage ? unmarshalPublicCatalogProductPropertiesManagedMongoDBStorageType(data.storage) : null,
  } as PublicCatalogProductPropertiesManagedMongoDB
}

const unmarshalPublicCatalogProductPropertiesManagedRedisDatabase = (data: unknown): PublicCatalogProductPropertiesManagedRedisDatabase => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedRedisDatabase' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesManagedRedisDatabase
}

const unmarshalPublicCatalogProductPropertiesManagedRelationalDatabase = (data: unknown): PublicCatalogProductPropertiesManagedRelationalDatabase => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesManagedRelationalDatabase' failed as data isn't a dictionary.`,
    )
  }

  return {
    management: data.management ? unmarshalPublicCatalogProductPropertiesManagedRelationalDatabaseManagementType(data.management) : null,
    multiAz: data.multi_az ? unmarshalPublicCatalogProductPropertiesManagedRelationalDatabaseMultiAzType(data.multi_az) : null,
    node: data.node ? unmarshalPublicCatalogProductPropertiesManagedRelationalDatabaseNodeType(data.node) : null,
    storage: data.storage ? unmarshalPublicCatalogProductPropertiesManagedRelationalDatabaseStorageType(data.storage) : null,
  } as PublicCatalogProductPropertiesManagedRelationalDatabase
}

const unmarshalPublicCatalogProductPropertiesObjectStorage = (data: unknown): PublicCatalogProductPropertiesObjectStorage => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesObjectStorage' failed as data isn't a dictionary.`,
    )
  }

  return {
    class: data.class ? unmarshalPublicCatalogProductPropertiesObjectStorageClassType(data.class) : null,
    internetTraffic: data.internet_traffic ? unmarshalPublicCatalogProductPropertiesObjectStorageInternetTrafficType(data.internet_traffic) : null,
    regionTraffic: data.region_traffic ? unmarshalPublicCatalogProductPropertiesObjectStorageRegionTrafficType(data.region_traffic) : null,
    restore: data.restore ? unmarshalPublicCatalogProductPropertiesObjectStorageRestoreType(data.restore) : null,
  } as PublicCatalogProductPropertiesObjectStorage
}

const unmarshalPublicCatalogProductPropertiesOpenSearch = (data: unknown): PublicCatalogProductPropertiesOpenSearch => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesOpenSearch' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesOpenSearch
}

const unmarshalPublicCatalogProductPropertiesSecretManager = (data: unknown): PublicCatalogProductPropertiesSecretManager => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesSecretManager' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesSecretManager
}

const unmarshalPublicCatalogProductPropertiesServerlessContainers = (data: unknown): PublicCatalogProductPropertiesServerlessContainers => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessContainers' failed as data isn't a dictionary.`,
    )
  }

  return {
    cpu: data.cpu ? unmarshalPublicCatalogProductPropertiesServerlessContainersCPUType(data.cpu) : null,
    memory: data.memory ? unmarshalPublicCatalogProductPropertiesServerlessContainersMemoryType(data.memory) : null,
  } as PublicCatalogProductPropertiesServerlessContainers
}

const unmarshalPublicCatalogProductPropertiesServerlessFunctions = (data: unknown): PublicCatalogProductPropertiesServerlessFunctions => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessFunctions' failed as data isn't a dictionary.`,
    )
  }

  return {
    consumption: data.consumption ? unmarshalPublicCatalogProductPropertiesServerlessFunctionsConsumptionType(data.consumption) : null,
    freeTier: data.free_tier ? unmarshalPublicCatalogProductPropertiesServerlessFunctionsFreeTierType(data.free_tier) : null,
    provision: data.provision ? unmarshalPublicCatalogProductPropertiesServerlessFunctionsProvisionType(data.provision) : null,
    request: data.request ? unmarshalPublicCatalogProductPropertiesServerlessFunctionsRequestType(data.request) : null,
    resources: unmarshalArrayOfObject(data.resources, unmarshalPublicCatalogProductPropertiesServerlessFunctionsRuntimeResource),
  } as PublicCatalogProductPropertiesServerlessFunctions
}

const unmarshalPublicCatalogProductPropertiesServerlessJobs = (data: unknown): PublicCatalogProductPropertiesServerlessJobs => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessJobs' failed as data isn't a dictionary.`,
    )
  }

  return {
    cpu: data.cpu ? unmarshalPublicCatalogProductPropertiesServerlessJobsCPUType(data.cpu) : null,
    memory: data.memory ? unmarshalPublicCatalogProductPropertiesServerlessJobsMemoryType(data.memory) : null,
  } as PublicCatalogProductPropertiesServerlessJobs
}

const unmarshalPublicCatalogProductPropertiesServerlessSqlDatabase = (data: unknown): PublicCatalogProductPropertiesServerlessSqlDatabase => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesServerlessSqlDatabase' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesServerlessSqlDatabase
}

const unmarshalPublicCatalogProductPropertiesSupportPlan = (data: unknown): PublicCatalogProductPropertiesSupportPlan => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPropertiesSupportPlan' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PublicCatalogProductPropertiesSupportPlan
}

const unmarshalPublicCatalogProductEnvironmentalImpactEstimation = (data: unknown): PublicCatalogProductEnvironmentalImpactEstimation => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductEnvironmentalImpactEstimation' failed as data isn't a dictionary.`,
    )
  }

  return {
    kgCo2Equivalent: data.kg_co2_equivalent ?? null,
    m3WaterUsage: data.m3_water_usage ?? null,
  } as PublicCatalogProductEnvironmentalImpactEstimation
}

const unmarshalPublicCatalogProductLocality = (data: unknown): PublicCatalogProductLocality => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductLocality' failed as data isn't a dictionary.`,
    )
  }

  return {
    datacenter: data.datacenter ?? null,
    global: data.global ?? null,
    region: data.region ?? null,
    zone: data.zone ?? null,
  } as PublicCatalogProductLocality
}

const unmarshalPublicCatalogProductPrice = (data: unknown): PublicCatalogProductPrice => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductPrice' failed as data isn't a dictionary.`,
    )
  }

  return {
    retailPrice: data.retail_price ? unmarshalMoney(data.retail_price) : null,
  } as PublicCatalogProductPrice
}

const unmarshalPublicCatalogProductProperties = (data: unknown): PublicCatalogProductProperties => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductProperties' failed as data isn't a dictionary.`,
    )
  }

  return {
    apacheKafka: data.apache_kafka ? unmarshalPublicCatalogProductPropertiesApacheKafka(data.apache_kafka) : null,
    appleSilicon: data.apple_silicon ? unmarshalPublicCatalogProductPropertiesAppleSilicon(data.apple_silicon) : null,
    blockStorage: data.block_storage ? unmarshalPublicCatalogProductPropertiesBlockStorage(data.block_storage) : null,
    cockpit: data.cockpit ? unmarshalPublicCatalogProductPropertiesCockpit(data.cockpit) : null,
    dedibox: data.dedibox ? unmarshalPublicCatalogProductPropertiesDedibox(data.dedibox) : null,
    elasticMetal: data.elastic_metal ? unmarshalPublicCatalogProductPropertiesElasticMetal(data.elastic_metal) : null,
    fileStorage: data.file_storage ? unmarshalPublicCatalogProductPropertiesFileStorage(data.file_storage) : null,
    generativeApis: data.generative_apis ? unmarshalPublicCatalogProductPropertiesGenerativeApis(data.generative_apis) : null,
    hardware: data.hardware ? unmarshalPublicCatalogProductPropertiesHardware(data.hardware) : null,
    instance: data.instance ? unmarshalPublicCatalogProductPropertiesInstance(data.instance) : null,
    instanceLocalSsdSnapshot: data.instance_local_ssd_snapshot ? unmarshalPublicCatalogProductPropertiesInstanceLocalSSDSnapshot(data.instance_local_ssd_snapshot) : null,
    instanceLocalSsdStorage: data.instance_local_ssd_storage ? unmarshalPublicCatalogProductPropertiesInstanceLocalSSDStorage(data.instance_local_ssd_storage) : null,
    keyManager: data.key_manager ? unmarshalPublicCatalogProductPropertiesKeyManager(data.key_manager) : null,
    kubernetes: data.kubernetes ? unmarshalPublicCatalogProductPropertiesKubernetes(data.kubernetes) : null,
    loadBalancer: data.load_balancer ? unmarshalPublicCatalogProductPropertiesLoadBalancer(data.load_balancer) : null,
    managedInference: data.managed_inference ? unmarshalPublicCatalogProductPropertiesManagedInference(data.managed_inference) : null,
    managedMongodb: data.managed_mongodb ? unmarshalPublicCatalogProductPropertiesManagedMongoDB(data.managed_mongodb) : null,
    managedRedisDatabase: data.managed_redis_database ? unmarshalPublicCatalogProductPropertiesManagedRedisDatabase(data.managed_redis_database) : null,
    managedRelationalDatabase: data.managed_relational_database ? unmarshalPublicCatalogProductPropertiesManagedRelationalDatabase(data.managed_relational_database) : null,
    objectStorage: data.object_storage ? unmarshalPublicCatalogProductPropertiesObjectStorage(data.object_storage) : null,
    openSearch: data.open_search ? unmarshalPublicCatalogProductPropertiesOpenSearch(data.open_search) : null,
    secretManager: data.secret_manager ? unmarshalPublicCatalogProductPropertiesSecretManager(data.secret_manager) : null,
    serverlessContainers: data.serverless_containers ? unmarshalPublicCatalogProductPropertiesServerlessContainers(data.serverless_containers) : null,
    serverlessFunctions: data.serverless_functions ? unmarshalPublicCatalogProductPropertiesServerlessFunctions(data.serverless_functions) : null,
    serverlessJobs: data.serverless_jobs ? unmarshalPublicCatalogProductPropertiesServerlessJobs(data.serverless_jobs) : null,
    serverlessSqlDatabase: data.serverless_sql_database ? unmarshalPublicCatalogProductPropertiesServerlessSqlDatabase(data.serverless_sql_database) : null,
    supportPlan: data.support_plan ? unmarshalPublicCatalogProductPropertiesSupportPlan(data.support_plan) : null,
  } as PublicCatalogProductProperties
}

const unmarshalPublicCatalogProductUnitOfMeasure = (data: unknown): PublicCatalogProductUnitOfMeasure => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProductUnitOfMeasure' failed as data isn't a dictionary.`,
    )
  }

  return {
    size: data.size,
    unit: data.unit,
  } as PublicCatalogProductUnitOfMeasure
}

const unmarshalPublicCatalogProduct = (data: unknown): PublicCatalogProduct => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicCatalogProduct' failed as data isn't a dictionary.`,
    )
  }

  return {
    badges: data.badges,
    description: data.description,
    endOfGrowthAt: unmarshalDate(data.end_of_growth_at) ?? null,
    endOfLifeAt: unmarshalDate(data.end_of_life_at) ?? null,
    endOfSaleAt: unmarshalDate(data.end_of_sale_at) ?? null,
    environmentalImpactEstimation: data.environmental_impact_estimation ? unmarshalPublicCatalogProductEnvironmentalImpactEstimation(data.environmental_impact_estimation) : null,
    locality: data.locality ? unmarshalPublicCatalogProductLocality(data.locality) : null,
    price: data.price ? unmarshalPublicCatalogProductPrice(data.price) : null,
    product: data.product,
    productCategory: data.product_category,
    properties: data.properties ? unmarshalPublicCatalogProductProperties(data.properties) : null,
    serviceCategory: data.service_category,
    sku: data.sku,
    status: data.status,
    unitOfMeasure: data.unit_of_measure ? unmarshalPublicCatalogProductUnitOfMeasure(data.unit_of_measure) : null,
    variant: data.variant,
  } as PublicCatalogProduct
}

export const unmarshalListPublicCatalogProductsResponse = (data: unknown): ListPublicCatalogProductsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListPublicCatalogProductsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    products: unmarshalArrayOfObject(data.products, unmarshalPublicCatalogProduct),
    totalCount: data.total_count,
  } as ListPublicCatalogProductsResponse
}
