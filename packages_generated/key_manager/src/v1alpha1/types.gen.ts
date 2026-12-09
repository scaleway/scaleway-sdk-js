// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type DataKeyAlgorithmSymmetricEncryption =
  | 'unknown_symmetric_encryption'
  | 'aes_256_gcm'

export type GenerateKeyMaterialImportParametersRequestWrappingAlgorithm =
  | 'unknown_wrapping_algorithm'
  | 'rsa_oaep_2048_sha256'
  | 'rsa_oaep_3072_sha256'
  | 'rsa_oaep_4096_sha256'

export type KeyAlgorithmAsymmetricEncryption =
  | 'unknown_asymmetric_encryption'
  | 'rsa_oaep_2048_sha256'
  | 'rsa_oaep_3072_sha256'
  | 'rsa_oaep_4096_sha256'

export type KeyAlgorithmAsymmetricSigning =
  | 'unknown_asymmetric_signing'
  | 'ec_p256_sha256'
  | 'ec_p384_sha384'
  | 'rsa_pss_2048_sha256'
  | 'rsa_pss_3072_sha256'
  | 'rsa_pss_4096_sha256'
  | 'rsa_pkcs1_2048_sha256'
  | 'rsa_pkcs1_3072_sha256'
  | 'rsa_pkcs1_4096_sha256'
  | 'ml_dsa_44'
  | 'ml_dsa_65'
  | 'ml_dsa_87'
  | 'ec_secp256k1_sha256'

export type KeyAlgorithmKeyEncapsulation =
  | 'unknown_key_encapsulation'
  | 'ml_kem_768'
  | 'ml_kem_1024'

export type KeyAlgorithmSymmetricEncryption =
  | 'unknown_symmetric_encryption'
  | 'aes_256_gcm'

export type KeyOrigin =
  | 'unknown_origin'
  | 'scaleway_kms'
  | 'external'

export type KeyProtectionLevel =
  | 'unknown_protection_level'
  | 'software'
  | 'hsm'

export type KeyRotationStatus =
  | 'unknown_status'
  | 'enabled'
  | 'deleted'

export type KeyState =
  | 'unknown_state'
  | 'enabled'
  | 'disabled'
  | 'pending_key_material'
  | 'scheduled_for_deletion'

export type ListAlgorithmsRequestUsage =
  | 'unknown_usage'
  | 'symmetric_encryption'
  | 'asymmetric_encryption'
  | 'asymmetric_signing'
  | 'key_encapsulation'

export type ListKeyRotationsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListKeysRequestOrderBy =
  | 'name_asc'
  | 'name_desc'
  | 'created_at_asc'
  | 'created_at_desc'
  | 'updated_at_asc'
  | 'updated_at_desc'

export type ListKeysRequestUsage =
  | 'unknown_usage'
  | 'symmetric_encryption'
  | 'asymmetric_encryption'
  | 'asymmetric_signing'
  | 'key_encapsulation'

export interface KeyRotationPolicy {
  /**
   * Time interval between two key rotations. The minimum duration is 24 hours and the maximum duration is 1 year (876000 hours).
   */
  rotationPeriod?: string | null
  /**
   * Timestamp indicating the next scheduled rotation.
   */
  nextRotationAt?: Date | null
}


export interface KeyUsage {
  /**
   * See the `Key.Algorithm.SymmetricEncryption` enum for a description of values.
   *
   * One-of ('usage'): at most one of 'symmetricEncryption', 'asymmetricEncryption', 'asymmetricSigning', 'keyEncapsulation' could be set.
   */
  symmetricEncryption?: KeyAlgorithmSymmetricEncryption | null
  /**
   * See the `Key.Algorithm.AsymmetricEncryption` enum for a description of values.
   *
   * One-of ('usage'): at most one of 'symmetricEncryption', 'asymmetricEncryption', 'asymmetricSigning', 'keyEncapsulation' could be set.
   */
  asymmetricEncryption?: KeyAlgorithmAsymmetricEncryption | null
  /**
   * See the `Key.Algorithm.AsymmetricSigning` enum for a description of values.
   *
   * One-of ('usage'): at most one of 'symmetricEncryption', 'asymmetricEncryption', 'asymmetricSigning', 'keyEncapsulation' could be set.
   */
  asymmetricSigning?: KeyAlgorithmAsymmetricSigning | null
  /**
   * See the `Key.Algorithm.KeyEncapulation` enum for a description of values.
   *
   * One-of ('usage'): at most one of 'symmetricEncryption', 'asymmetricEncryption', 'asymmetricSigning', 'keyEncapsulation' could be set.
   */
  keyEncapsulation?: KeyAlgorithmKeyEncapsulation | null
}


export interface ImportKeyMaterialRequestEncryptedKeyMaterial {
  /**
   * This material must be encrypted using the public key and the exact wrapping algorithm returned by the `GetKeyMaterialImportParameters` method.
   */
  data: string
  /**
   * The secure import token returned by the `GetKeyMaterialImportParameters` method.
   */
  importToken: string
}


export interface ListAlgorithmsResponseAlgorithm {
  usage: string
  name: string
  recommended: boolean
}


export interface KeyRotation {
  /**
   * ID of the associated key.
   */
  keyId: string
  /**
   * The rotation index tracks the specific version of the key material.
   */
  index: number
  /**
   * See the `KeyRotation.Status` enum for a description of possible values.
   */
  status: KeyRotationStatus
  /**
   * Returns `true` if the key was rotated manually, or `false` if it was rotated automatically by a rotation policy.
   */
  manuallyRotated: boolean
  /**
   * Key rotation creation date.
   */
  createdAt?: Date | null
  /**
   * Key rotation last modification date.
   */
  updatedAt?: Date | null
  /**
   * Key rotation deletion date.
   */
  deletedAt?: Date | null
}


export interface Key {
  /**
   * ID of the key.
   */
  id: string
  /**
   * The SRN of the key.
   */
  srn: string
  /**
   * ID of the Project containing the key.
   */
  projectId: string
  /**
   * ID of the Organization containing the key.
   */
  organizationId: string
  /**
   * Name of the key.
   */
  name: string
  /**
   * See the `Key.Usage` enum for a description of possible values.
   */
  usage?: KeyUsage | null
  /**
   * See the `Key.State` enum for a description of possible values.
   */
  state: KeyState
  /**
   * The rotation count tracks the number of times the key has been rotated.
   */
  rotationCount: number
  /**
   * Key creation date.
   */
  createdAt?: Date | null
  /**
   * Key last modification date.
   */
  updatedAt?: Date | null
  /**
   * Returns `true` if key protection is applied to the key.
   */
  protected: boolean
  /**
   * Returns `true` if the key is locked.
   */
  locked: boolean
  /**
   * Description of the key.
   */
  description?: string | null
  /**
   * List of the key's tags.
   */
  tags: string[]
  /**
   * Key last rotation date.
   */
  rotatedAt?: Date | null
  /**
   * Key rotation policy.
   */
  rotationPolicy?: KeyRotationPolicy | null
  /**
   * Refer to the `Key.Origin` enum for a description of values.
   */
  origin: KeyOrigin
  /**
   * Returns the time at which deletion was requested.
   */
  deletionRequestedAt?: Date | null
  /**
   * Refer to the `Key.ProtectionLevel` enum for a description of values.
   */
  protectionLevel: KeyProtectionLevel
  /**
   * Region where the key is stored.
   */
  region: ScwRegion
}


export type CreateKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project containing the key.
   */
  projectId?: string | null
  /**
   * (Optional) Name of the key.
   */
  name?: string | null
  /**
   * See the `Key.Usage` enum for a description of possible values.
   */
  usage?: KeyUsage | null
  /**
   * (Optional) Description of the key.
   */
  description?: string | null
  /**
   * (Optional) List of the key's tags.
   */
  tags?: string[] | null
  /**
   * If not specified, no rotation policy will be applied to the key.
   */
  rotationPolicy?: KeyRotationPolicy | null
  /**
   * Default value is `false`.
   */
  unprotected: boolean
  /**
   * Refer to the `Key.Origin` enum for a description of values.
   */
  origin?: KeyOrigin | null
  /**
   * Refer to the `Key.Protection` enum for a description of values.
   */
  protectionLevel?: KeyProtectionLevel | null
}


export interface DataKey {
  /**
   * ID of the data encryption key.
   */
  keyId: string
  /**
   * Symmetric encryption algorithm of the data encryption key (`AES-256-GCM`).
   */
  algorithm: DataKeyAlgorithmSymmetricEncryption
  /**
   * Your data encryption key's ciphertext can be stored safely. It can only be decrypted through the keys you create in Key Manager, using the relevant key ID.
   */
  ciphertext: string
  /**
   * (Optional) Your data encryption key's plaintext allows you to use the key immediately upon creation. It must neither be stored or shared.
   */
  plaintext?: string | null
  /**
   * Data encryption key creation date.
   */
  createdAt?: Date | null
}


export type DecryptRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * The key must have an usage set to `symmetric_encryption` or `asymmetric_encryption`.
   */
  keyId: string
  /**
   * Data size must be between 1 and 131071 bytes.
   */
  ciphertext: string
  /**
   * The additional data must match the value passed in the encryption request. Only supported by keys with a usage set to `symmetric_encryption`.
   */
  associatedData?: string | null
}


export interface DecryptResponse {
  /**
   * ID of the key used for decryption.
   */
  keyId: string
  /**
   * Key's decrypted data.
   */
  plaintext: string
  /**
   * If the data was already encrypted with the latest key rotation, no output will be returned in the response object.
   */
  ciphertext?: string | null
}


export type DeleteKeyMaterialRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key of which to delete the key material.
   */
  keyId: string
  /**
   * Default to latest rotation if not set.
   */
  keyRotationIndex?: number | null
}


export type DeleteKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to delete.
   */
  keyId: string
}


export type DisableKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to disable.
   */
  keyId: string
}


export type EnableKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to enable.
   */
  keyId: string
}


export type EncryptRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * The key must have an usage set to `symmetric_encryption` or `asymmetric_encryption`.
   */
  keyId: string
  /**
   * Data size must be between 1 and 65535 bytes.
   */
  plaintext: string
  /**
   * Additional data which will not be encrypted, but authenticated and appended to the encrypted payload. Only supported by keys with a usage set to `symmetric_encryption`.
   */
  associatedData?: string | null
}


export interface EncryptResponse {
  /**
   * ID of the key used for encryption.
   */
  keyId: string
  /**
   * Key's encrypted data.
   */
  ciphertext: string
}


export type GenerateDataKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key.
   */
  keyId: string
  /**
   * See the `DataKey.Algorithm.SymmetricEncryption` enum for a description of values.
   */
  algorithm?: DataKeyAlgorithmSymmetricEncryption | null
  /**
   * Default value is `false`, meaning that the plaintext is returned.
Set it to `true` if you do not wish the plaintext to be returned in the response object.
   */
  withoutPlaintext: boolean
}


export type GenerateKeyMaterialImportParametersRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key into which to import the key material.
   */
  keyId: string
  /**
   * Supported values are: `rsa_oaep_2048_sha256`, `rsa_oaep_3072_sha256`, `rsa_oaep_4096_sha256`.
   */
  wrappingAlgorithm?: GenerateKeyMaterialImportParametersRequestWrappingAlgorithm | null
}


export interface GenerateKeyMaterialImportParametersResponse {
  /**
   * ID of the target key.
   */
  keyId: string
  /**
   * The public key to wrap the key material.
   */
  publicKey: string
  /**
   * The token generated to authorize the import operation.
   */
  importToken: string
}


export type GetKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to target.
   */
  keyId: string
}


export type GetPublicKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key.
   */
  keyId: string
}


export type ImportKeyMaterialRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * The key's origin must be `external`.
   */
  keyId: string
  /**
   * @deprecated Deprecated. Use `encrypted_key_material` instead. The key material is a random sequence of bytes used to derive a cryptographic key.
   *
   * One-of ('material'): at most one of 'keyMaterial', 'encryptedKeyMaterial' could be set.
   */
  keyMaterial?: string | null
  /**
   * A salt is random data added to key material to ensure unique derived keys, even if the input is similar. It helps strengthen security when the key material has low randomness (low entropy).
   */
  salt?: string | null
  /**
   * This material must be encrypted using the public key and the exact wrapping algorithm returned by the `GetKeyMaterialImportParameters` method.
   *
   * One-of ('material'): at most one of 'keyMaterial', 'encryptedKeyMaterial' could be set.
   */
  encryptedKeyMaterial?: ImportKeyMaterialRequestEncryptedKeyMaterial | null
}


export type ListAlgorithmsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Filter by key usage.
   */
  usages?: ListAlgorithmsRequestUsage[] | null
}


export interface ListAlgorithmsResponse {
  /**
   * Returns a list of algorithms matching the requested criteria.
   */
  algorithms: ListAlgorithmsResponseAlgorithm[]
}


export type ListKeyRotationsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to list rotations for.
   */
  keyId: string
  orderBy?: ListKeyRotationsRequestOrderBy | null
  page?: number | null
  pageSize?: number | null
  /**
   * See the `KeyRotation.Status` enum for a description of possible values.
   */
  status?: KeyRotationStatus[] | null
}


export interface ListKeyRotationsResponse {
  /**
   * Single page of key rotations matching the requested criteria.
   */
  rotations: KeyRotation[]
  /**
   * Total count of key rotations matching the requested criteria.
   */
  totalCount: number
}


export type ListKeysRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * (Optional) Filter by Organization ID.
   */
  organizationId?: string | null
  /**
   * (Optional) Filter by Project ID.
   */
  projectId?: string | null
  orderBy?: ListKeysRequestOrderBy | null
  page?: number | null
  pageSize?: number | null
  /**
   * (Optional) List of tags to filter on.
   */
  tags?: string[] | null
  /**
   * (Optional) Filter by key name.
   */
  name?: string | null
  /**
   * Select from symmetric encryption, asymmetric encryption, asymmetric signing or key_encapsulation.
   */
  usage?: ListKeysRequestUsage | null
  /**
   * Filter keys based on their deletion status. By default, only keys not scheduled for deletion are returned in the output.
   */
  scheduledForDeletion: boolean
  /**
   * Select from software or hsm.
   */
  protectionLevel?: KeyProtectionLevel | null
}


export interface ListKeysResponse {
  /**
   * Single page of keys matching the requested criteria.
   */
  keys: Key[]
  /**
   * Total count of keys matching the requested criteria.
   */
  totalCount: number
}


export type ProtectKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to apply key protection to.
   */
  keyId: string
}


export interface PublicKey {
  pem: string
}


export type RestoreKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  keyId: string
}


export type RotateKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to rotate.
   */
  keyId: string
}


export type SignRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to use for signing.
   */
  keyId: string
  /**
   * For ECDSA and RSA keys, the digest generated using the key's hashing algorithm: 32 bytes (SHA-256) or 48 bytes (SHA-384).
The 64-byte bound only exists for the ML-DSA backward-compatibility case below.
Also accepted for ML-DSA for backward compatibility only; signatures may not conform to the ML-DSA spec, not recommended for new usage. Prefer `message` or `external_mu` for ML-DSA.
   *
   * One-of ('payload'): at most one of 'digest', 'msg', 'externalMu' could be set.
   */
  digest?: string | null
  /**
   * Only supported for ML-DSA keys (`raw` signing): the server computes the μ message representative internally before signing. Between 1 and 4096 bytes.
   *
   * One-of ('payload'): at most one of 'digest', 'msg', 'externalMu' could be set.
   */
  msg?: string | null
  /**
   * Must equal SHAKE256(tr ‖ 0x00 ‖ 0x00 ‖ message), where `tr` is the SHAKE256 of the key's public key. Signatures produced from other pre-hash computations (e.g. HashML-DSA) cannot be verified through this API.
   *
   * One-of ('payload'): at most one of 'digest', 'msg', 'externalMu' could be set.
   */
  externalMu?: string | null
}


export interface SignResponse {
  /**
   * ID of the key used to generate the signature.
   */
  keyId: string
  /**
   * The message signature.
   */
  signature: string
}


export type UnprotectKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to remove key protection from.
   */
  keyId: string
}


export type UnwrapKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  keyId: string
  ciphertext: string
  associatedData?: string | null
}


export interface UnwrapKeyResponse {
  keyId: string
  plaintext: string
}


export type UpdateKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to update.
   */
  keyId: string
  /**
   * (Optional) Updated name of the key.
   */
  name?: string | null
  /**
   * (Optional) Updated description of the key.
   */
  description?: string | null
  /**
   * (Optional) Updated list of the key's tags.
   */
  tags?: string[] | null
  /**
   * If not specified, the key's existing rotation policy applies.
   */
  rotationPolicy?: KeyRotationPolicy | null
}


export type VerifyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the key to use for signature verification.
   */
  keyId: string
  /**
   * For ECDSA and RSA keys, the digest of the original message, generated using the key's hashing algorithm.
   *
   * One-of ('payload'): at most one of 'digest', 'msg' could be set.
   */
  digest?: string | null
  /**
   * For ML-DSA keys, the full original message. This also verifies signatures made with `raw` or `external_mu`: send the message whose μ was signed, not the μ itself (a μ payload always fails). Messages over 4096 bytes cannot be verified through this endpoint.
   *
   * One-of ('payload'): at most one of 'digest', 'msg' could be set.
   */
  msg?: string | null
  /**
   * The message signature to verify.
   */
  signature: string
}


export interface VerifyResponse {
  /**
   * ID of the key used for verification.
   */
  keyId: string
  /**
   * Returns `true` if the signature is valid for the digest and key, and `false` otherwise.
   */
  valid: boolean
}


export type WrapKeyRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  keyId: string
  plaintext: string
  associatedData?: string | null
}


export interface WrapKeyResponse {
  keyId: string
  ciphertext: string
}


