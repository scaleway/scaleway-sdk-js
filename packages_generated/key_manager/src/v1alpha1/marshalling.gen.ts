// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  KeyRotationPolicy,
  KeyUsage,
  Key,
  DataKey,
  DecryptResponse,
  EncryptResponse,
  GenerateKeyMaterialImportParametersResponse,
  ListAlgorithmsResponseAlgorithm,
  ListAlgorithmsResponse,
  KeyRotation,
  ListKeyRotationsResponse,
  ListKeysResponse,
  PublicKey,
  SignResponse,
  UnwrapKeyResponse,
  VerifyResponse,
  WrapKeyResponse,
  CreateKeyRequest,
  DecryptRequest,
  DeleteKeyMaterialRequest,
  EncryptRequest,
  GenerateDataKeyRequest,
  GenerateKeyMaterialImportParametersRequest,
  ImportKeyMaterialRequestEncryptedKeyMaterial,
  ImportKeyMaterialRequest,
  SignRequest,
  UnwrapKeyRequest,
  UpdateKeyRequest,
  VerifyRequest,
  WrapKeyRequest,
} from './types.gen.js'

const unmarshalKeyRotationPolicy = (data: unknown): KeyRotationPolicy => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KeyRotationPolicy' failed as data isn't a dictionary.`,
    )
  }

  return {
    nextRotationAt: unmarshalDate(data.next_rotation_at) ?? null,
    rotationPeriod: data.rotation_period ?? null,
  } as KeyRotationPolicy
}

const unmarshalKeyUsage = (data: unknown): KeyUsage => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KeyUsage' failed as data isn't a dictionary.`,
    )
  }

  return {
    asymmetricEncryption: data.asymmetric_encryption ? data.asymmetric_encryption : null,
    asymmetricSigning: data.asymmetric_signing ? data.asymmetric_signing : null,
    keyEncapsulation: data.key_encapsulation ? data.key_encapsulation : null,
    symmetricEncryption: data.symmetric_encryption ? data.symmetric_encryption : null,
  } as KeyUsage
}

export const unmarshalKey = (data: unknown): Key => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Key' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    deletionRequestedAt: unmarshalDate(data.deletion_requested_at) ?? null,
    description: data.description ?? null,
    id: data.id,
    locked: data.locked,
    name: data.name,
    organizationId: data.organization_id,
    origin: data.origin,
    projectId: data.project_id,
    protected: data.protected,
    protectionLevel: data.protection_level,
    region: data.region,
    rotatedAt: unmarshalDate(data.rotated_at) ?? null,
    rotationCount: data.rotation_count,
    rotationPolicy: data.rotation_policy ? unmarshalKeyRotationPolicy(data.rotation_policy) : null,
    srn: data.srn,
    state: data.state,
    tags: data.tags,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    usage: data.usage ? unmarshalKeyUsage(data.usage) : null,
  } as Key
}

export const unmarshalDataKey = (data: unknown): DataKey => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DataKey' failed as data isn't a dictionary.`,
    )
  }

  return {
    algorithm: data.algorithm,
    ciphertext: data.ciphertext,
    createdAt: unmarshalDate(data.created_at) ?? null,
    keyId: data.key_id,
    plaintext: data.plaintext ?? null,
  } as DataKey
}

export const unmarshalDecryptResponse = (data: unknown): DecryptResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DecryptResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    ciphertext: data.ciphertext ?? null,
    keyId: data.key_id,
    plaintext: data.plaintext,
  } as DecryptResponse
}

export const unmarshalEncryptResponse = (data: unknown): EncryptResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EncryptResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    ciphertext: data.ciphertext,
    keyId: data.key_id,
  } as EncryptResponse
}

export const unmarshalGenerateKeyMaterialImportParametersResponse = (data: unknown): GenerateKeyMaterialImportParametersResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'GenerateKeyMaterialImportParametersResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    importToken: data.import_token,
    keyId: data.key_id,
    publicKey: data.public_key,
  } as GenerateKeyMaterialImportParametersResponse
}

const unmarshalListAlgorithmsResponseAlgorithm = (data: unknown): ListAlgorithmsResponseAlgorithm => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListAlgorithmsResponseAlgorithm' failed as data isn't a dictionary.`,
    )
  }

  return {
    name: data.name,
    recommended: data.recommended,
    usage: data.usage,
  } as ListAlgorithmsResponseAlgorithm
}

export const unmarshalListAlgorithmsResponse = (data: unknown): ListAlgorithmsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListAlgorithmsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    algorithms: unmarshalArrayOfObject(data.algorithms, unmarshalListAlgorithmsResponseAlgorithm),
  } as ListAlgorithmsResponse
}

const unmarshalKeyRotation = (data: unknown): KeyRotation => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KeyRotation' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    deletedAt: unmarshalDate(data.deleted_at) ?? null,
    index: data.index,
    keyId: data.key_id,
    manuallyRotated: data.manually_rotated,
    status: data.status,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as KeyRotation
}

export const unmarshalListKeyRotationsResponse = (data: unknown): ListKeyRotationsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListKeyRotationsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    rotations: unmarshalArrayOfObject(data.rotations, unmarshalKeyRotation),
    totalCount: data.total_count,
  } as ListKeyRotationsResponse
}

export const unmarshalListKeysResponse = (data: unknown): ListKeysResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListKeysResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    keys: unmarshalArrayOfObject(data.keys, unmarshalKey),
    totalCount: data.total_count,
  } as ListKeysResponse
}

export const unmarshalPublicKey = (data: unknown): PublicKey => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PublicKey' failed as data isn't a dictionary.`,
    )
  }

  return {
    pem: data.pem,
  } as PublicKey
}

export const unmarshalSignResponse = (data: unknown): SignResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SignResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    keyId: data.key_id,
    signature: data.signature,
  } as SignResponse
}

export const unmarshalUnwrapKeyResponse = (data: unknown): UnwrapKeyResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'UnwrapKeyResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    keyId: data.key_id,
    plaintext: data.plaintext,
  } as UnwrapKeyResponse
}

export const unmarshalVerifyResponse = (data: unknown): VerifyResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VerifyResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    keyId: data.key_id,
    valid: data.valid,
  } as VerifyResponse
}

export const unmarshalWrapKeyResponse = (data: unknown): WrapKeyResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'WrapKeyResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    ciphertext: data.ciphertext,
    keyId: data.key_id,
  } as WrapKeyResponse
}

const marshalKeyRotationPolicy = (
  request: KeyRotationPolicy,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  next_rotation_at: request.nextRotationAt,
  rotation_period: request.rotationPeriod,
})

const marshalKeyUsage = (
  request: KeyUsage,
  defaults: DefaultValues,
): Record<string, unknown> => ({  
  ...resolveOneOf([
    {param: 'symmetric_encryption',
      value: request.symmetricEncryption,
    },
    {param: 'asymmetric_encryption',
      value: request.asymmetricEncryption,
    },
    {param: 'asymmetric_signing',
      value: request.asymmetricSigning,
    },
    {param: 'key_encapsulation',
      value: request.keyEncapsulation,
    },
  ]),
})

export const marshalCreateKeyRequest = (
  request: CreateKeyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  name: request.name,
  origin: request.origin,
  project_id: request.projectId ?? defaults.defaultProjectId,
  protection_level: request.protectionLevel,
  rotation_policy: ((request.rotationPolicy != null) ?  marshalKeyRotationPolicy(request.rotationPolicy, defaults): undefined),
  tags: request.tags,
  unprotected: request.unprotected,
  usage: ((request.usage != null) ?  marshalKeyUsage(request.usage, defaults): undefined),
})

export const marshalDecryptRequest = (
  request: DecryptRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  associated_data: request.associatedData,
  ciphertext: request.ciphertext,
})

export const marshalDeleteKeyMaterialRequest = (
  request: DeleteKeyMaterialRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  key_rotation_index: request.keyRotationIndex,
})

export const marshalEncryptRequest = (
  request: EncryptRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  associated_data: request.associatedData,
  plaintext: request.plaintext,
})

export const marshalGenerateDataKeyRequest = (
  request: GenerateDataKeyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  algorithm: request.algorithm,
  without_plaintext: request.withoutPlaintext,
})

export const marshalGenerateKeyMaterialImportParametersRequest = (
  request: GenerateKeyMaterialImportParametersRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  wrapping_algorithm: request.wrappingAlgorithm,
})

const marshalImportKeyMaterialRequestEncryptedKeyMaterial = (
  request: ImportKeyMaterialRequestEncryptedKeyMaterial,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  data: request.data,
  import_token: request.importToken,
})

export const marshalImportKeyMaterialRequest = (
  request: ImportKeyMaterialRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  salt: request.salt,  
  ...resolveOneOf<string | Record<string, unknown>>([
    {param: 'key_material',
      value: request.keyMaterial,
    },
    {param: 'encrypted_key_material',
      value: (request.encryptedKeyMaterial != null) ? marshalImportKeyMaterialRequestEncryptedKeyMaterial(request.encryptedKeyMaterial, defaults)
      : undefined,
    },
  ]),
})

export const marshalSignRequest = (
  request: SignRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({  
  ...resolveOneOf([
    {param: 'digest',
      value: request.digest,
    },
    {param: 'msg',
      value: request.msg,
    },
    {param: 'external_mu',
      value: request.externalMu,
    },
  ]),
})

export const marshalUnwrapKeyRequest = (
  request: UnwrapKeyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  associated_data: request.associatedData,
  ciphertext: request.ciphertext,
})

export const marshalUpdateKeyRequest = (
  request: UpdateKeyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  name: request.name,
  rotation_policy: ((request.rotationPolicy != null) ?  marshalKeyRotationPolicy(request.rotationPolicy, defaults): undefined),
  tags: request.tags,
})

export const marshalVerifyRequest = (
  request: VerifyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  signature: request.signature,  
  ...resolveOneOf([
    {param: 'digest',
      value: request.digest,
    },
    {param: 'msg',
      value: request.msg,
    },
  ]),
})

export const marshalWrapKeyRequest = (
  request: WrapKeyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  associated_data: request.associatedData,
  plaintext: request.plaintext,
})
