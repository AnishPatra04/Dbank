import type { Principal } from '@dfinity/principal';
import type { ActorMethod } from '@dfinity/agent';
import type { IDL } from '@dfinity/candid';

export type Aaguid = Uint8Array | number[];
export type AccountDelegationError = { 'NoSuchDelegation' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export interface AccountInfo {
  'name' : [] | [string],
  'origin' : string,
  'account_number' : [] | [AccountNumber],
  'last_used' : [] | [Timestamp],
}
export type AccountNumber = bigint;
export interface AccountUpdate { 'name' : [] | [string] }
export type AddTentativeDeviceResponse = {
    'device_registration_mode_off' : null
  } |
  { 'another_device_tentatively_added' : null } |
  { 'passkey_with_this_public_key_is_already_used' : null } |
  {
    'added_tentatively' : {
      'verification_code' : string,
      'device_registration_timeout' : Timestamp,
    }
  };
export type AnalyticsConfig = {
    'Plausible' : {
      'domain' : [] | [string],
      'track_localhost' : [] | [boolean],
      'hash_mode' : [] | [boolean],
      'api_host' : [] | [string],
    }
  };
export interface AnchorCredentials {
  'recovery_phrases' : Array<PublicKey>,
  'credentials' : Array<WebAuthnCredential>,
  'recovery_credentials' : Array<WebAuthnCredential>,
}
export interface ArchiveConfig {
  'polling_interval_ns' : bigint,
  'entries_buffer_limit' : bigint,
  'module_hash' : Uint8Array | number[],
  'entries_fetch_limit' : number,
}
export interface ArchiveInfo {
  'archive_config' : [] | [ArchiveConfig],
  'archive_canister' : [] | [Principal],
}
export interface AttributeSpec {
  'key' : string,
  'value' : [] | [Uint8Array | number[]],
  'omit_scope' : boolean,
}
export type Aud = string;
export type AuthnMethod = { 'PubKey' : PublicKeyAuthn } |
  { 'WebAuthn' : WebAuthn };
export type AuthnMethodAddError = { 'InvalidMetadata' : string };
export interface AuthnMethodConfirmationCode {
  'confirmation_code' : string,
  'expiration' : Timestamp,
}
export type AuthnMethodConfirmationError = {
    'InternalCanisterError' : string
  } |
  { 'RegistrationModeOff' : null } |
  { 'Unauthorized' : Principal } |
  { 'NoAuthnMethodToConfirm' : null } |
  { 'WrongCode' : { 'retries_left' : number } };
export interface AuthnMethodData {
  'security_settings' : AuthnMethodSecuritySettings,
  'metadata' : MetadataMapV2,
  'last_authentication' : [] | [Timestamp],
  'authn_method' : AuthnMethod,
}
export type AuthnMethodMetadataReplaceError = { 'AuthnMethodNotFound' : null } |
  { 'InvalidMetadata' : string };
export type AuthnMethodProtection = { 'Protected' : null } |
  { 'Unprotected' : null };
export type AuthnMethodPurpose = { 'Recovery' : null } |
  { 'Authentication' : null };
export type AuthnMethodRegisterError = {
    'PasskeyWithThisPublicKeyIsAlreadyUsed' : null
  } |
  { 'RegistrationModeOff' : null } |
  { 'RegistrationAlreadyInProgress' : null } |
  { 'NotSelfAuthenticating' : Principal } |
  { 'InvalidMetadata' : string };
export interface AuthnMethodRegistrationInfo {
  'expiration' : Timestamp,
  'session' : [] | [Principal],
  'authn_method' : [] | [AuthnMethodData],
}
export type AuthnMethodRegistrationModeEnterError = {
    'InvalidRegistrationId' : string
  } |
  { 'InternalCanisterError' : string } |
  { 'AlreadyInProgress' : null } |
  { 'Unauthorized' : Principal };
export type AuthnMethodRegistrationModeExitError = {
    'PasskeyWithThisPublicKeyIsAlreadyUsed' : null
  } |
  { 'InternalCanisterError' : string } |
  { 'RegistrationModeOff' : null } |
  { 'Unauthorized' : Principal } |
  { 'InvalidMetadata' : string };
export type AuthnMethodReplaceError = {
    'PasskeyWithThisPublicKeyIsAlreadyUsed' : null
  } |
  { 'AuthnMethodNotFound' : null } |
  { 'InvalidMetadata' : string };
export interface AuthnMethodSecuritySettings {
  'protection' : AuthnMethodProtection,
  'purpose' : AuthnMethodPurpose,
}
export type AuthnMethodSecuritySettingsReplaceError = {
    'AuthnMethodNotFound' : null
  };
export interface AuthnMethodSessionInfo {
  'name' : [] | [string],
  'created_at' : [] | [Timestamp],
}
export interface BufferedArchiveEntry {
  'sequence_number' : bigint,
  'entry' : Uint8Array | number[],
  'anchor_number' : UserNumber,
  'timestamp' : Timestamp,
}
export interface CaptchaConfig {
  'max_unsolved_captchas' : bigint,
  'captcha_trigger' : {
      'Dynamic' : {
        'reference_rate_sampling_interval_s' : bigint,
        'threshold_pct' : number,
        'current_rate_sampling_interval_s' : bigint,
      }
    } |
    { 'Static' : { 'CaptchaDisabled' : null } | { 'CaptchaEnabled' : null } },
}
export type CaptchaResult = ChallengeResult;
export interface CertifiedAttribute {
  'key' : string,
  'signature' : Uint8Array | number[],
  'value' : Uint8Array | number[],
}
export interface CertifiedAttributes {
  'expires_at_timestamp_ns' : Timestamp,
  'certified_attributes' : Array<CertifiedAttribute>,
}
export interface Challenge {
  'png_base64' : string,
  'challenge_key' : ChallengeKey,
}
export type ChallengeKey = string;
export interface ChallengeResult { 'key' : ChallengeKey, 'chars' : string }
export interface CheckCaptchaArg { 'solution' : string }
export type CheckCaptchaError = { 'NoRegistrationFlow' : null } |
  { 'UnexpectedCall' : { 'next_step' : RegistrationFlowNextStep } } |
  { 'WrongSolution' : { 'new_captcha_png_base64' : string } };
export type CreateAccountError = { 'AccountLimitReached' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  { 'NameTooLong' : null };
export type CredentialId = Uint8Array | number[];
export interface Delegation {
  'pubkey' : PublicKey,
  'targets' : [] | [Array<Principal>],
  'expiration' : Timestamp,
}
export interface DelegationChain { 'links' : Array<DelegationLink> }
export interface DelegationLink {
  'child_dnskey' : SignedRRset,
  'child_ds' : SignedRRset,
}
export type DeployArchiveResult = { 'creation_in_progress' : null } |
  { 'success' : Principal } |
  { 'failed' : string };
export interface DeviceData {
  'alias' : string,
  'metadata' : [] | [MetadataMap],
  'origin' : [] | [string],
  'protection' : DeviceProtection,
  'pubkey' : DeviceKey,
  'key_type' : KeyType,
  'aaguid' : [] | [Aaguid],
  'purpose' : Purpose,
  'credential_id' : [] | [CredentialId],
}
export type DeviceKey = PublicKey;
export interface DeviceKeyWithAnchor {
  'pubkey' : DeviceKey,
  'anchor_number' : UserNumber,
}
export type DeviceProtection = { 'unprotected' : null } |
  { 'protected' : null };
export interface DeviceRegistrationInfo {
  'tentative_device' : [] | [DeviceData],
  'expiration' : Timestamp,
  'tentative_session' : [] | [Principal],
}
export interface DeviceWithUsage {
  'alias' : string,
  'last_usage' : [] | [Timestamp],
  'metadata' : [] | [MetadataMap],
  'origin' : [] | [string],
  'protection' : DeviceProtection,
  'pubkey' : DeviceKey,
  'key_type' : KeyType,
  'aaguid' : [] | [Aaguid],
  'purpose' : Purpose,
  'credential_id' : [] | [CredentialId],
}
export interface DiscoverableOidcConfig { 'discovery_domain' : string }
export interface DnsProofBundle {
  'root_dnskey' : SignedRRset,
  'hops' : Array<SignedRRset>,
  'chains' : Array<DelegationChain>,
}
export interface DnssecConfig { 'root_anchors' : Array<DnssecRootAnchor> }
export interface DnssecRootAnchor {
  'algorithm' : number,
  'key_tag' : number,
  'digest_type' : number,
  'digest' : Uint8Array | number[],
}
export interface DohConfig {
  'max_cache_age_secs' : [] | [bigint],
  'allowed_domains' : Array<string>,
}
export type DohFailureReason = { 'AllProvidersFailed' : null } |
  { 'ResponseMalformed' : string } |
  { 'QuorumFailed' : { 'total' : number, 'agreeing' : number } };
export interface DummyAuthConfig { 'prompt_for_index' : boolean }
export interface EmailRecoveryChallenge {
  'nonce' : string,
  'expires_at' : Timestamp,
}
export interface EmailRecoveryCredential {
  'created_at' : Timestamp,
  'address' : string,
  'last_used' : [] | [Timestamp],
}
export interface EmailRecoveryDiagnostics {
  'created_at' : Timestamp,
  'verification_path' : VerificationPath,
  'message_id' : [] | [string],
  'reason_code' : string,
}
export interface EmailRecoveryDnsInput {
  'dns_proof' : [] | [DnsProofBundle],
  'address' : string,
}
export type EmailRecoveryError = { 'EmailVerificationFailed' : string } |
  { 'DkimLeafMismatch' : null } |
  { 'InternalCanisterError' : string } |
  { 'NonceUnknown' : null } |
  { 'DohFetchFailed' : DohFailureReason } |
  { 'NoDkimLeafExpected' : null } |
  { 'DomainNotSupported' : string } |
  { 'AddressNotRegistered' : null } |
  { 'EmptyDkimLeafHops' : null } |
  { 'Unauthorized' : Principal } |
  { 'NonceExpired' : null } |
  { 'AddressMismatch' : null } |
  { 'DomainNotAllowlisted' : string } |
  { 'SubjectNotSigned' : null } |
  { 'AddressAlreadyRegistered' : null };
export interface EmailRecoveryGetDelegationArgs {
  'session_key' : SessionKey,
  'expiration' : Timestamp,
  'nonce' : string,
}
export interface EmailRecoveryResolveViaDohArg { 'nonce' : string }
export type EmailRecoveryStatus = { 'Failed' : EmailRecoveryError } |
  { 'ResolvingDoh' : null } |
  { 'NeedDkimLeaf' : { 'selector' : string } } |
  {
    'RecoveryReady' : {
      'user_key' : UserKey,
      'expiration' : Timestamp,
      'anchor_number' : IdentityNumber,
    }
  } |
  { 'RegistrationSucceeded' : null } |
  { 'Expired' : null } |
  { 'Pending' : null };
export interface EmailRecoverySubmitDkimLeafArg {
  'extra_chains' : Array<DelegationChain>,
  'hops' : Array<SignedRRset>,
  'nonce' : string,
}
export type FrontendHostname = string;
export type GetAccountError = {
    'NoSuchOrigin' : { 'anchor_number' : UserNumber }
  } |
  {
    'NoSuchAccount' : {
      'origin' : FrontendHostname,
      'anchor_number' : UserNumber,
    }
  };
export type GetAccountsError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export type GetAttributesError = { 'AuthorizationError' : Principal } |
  { 'ValidationError' : { 'problems' : Array<string> } } |
  { 'GetAccountError' : GetAccountError };
export interface GetAttributesRequest {
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'attributes' : Array<[string, Uint8Array | number[]]>,
  'issued_at_timestamp_ns' : Timestamp,
  'identity_number' : IdentityNumber,
}
export type GetDefaultAccountError = {
    'NoSuchOrigin' : { 'anchor_number' : UserNumber }
  } |
  { 'NoSuchAnchor' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export type GetDelegationResponse = { 'no_such_delegation' : null } |
  { 'signed_delegation' : SignedDelegation };
export type GetIcrc3AttributeError = { 'AuthorizationError' : Principal } |
  { 'NoSuchSignature' : null } |
  { 'ValidationError' : { 'problems' : Array<string> } } |
  { 'GetAccountError' : GetAccountError };
export interface GetIcrc3AttributeRequest {
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'message' : Uint8Array | number[],
  'identity_number' : IdentityNumber,
}
export interface GetIcrc3AttributeResponse {
  'signature' : Uint8Array | number[],
}
export type GetIdAliasError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  { 'NoSuchCredentials' : string };
export interface GetIdAliasRequest {
  'rp_id_alias_jwt' : string,
  'issuer' : FrontendHostname,
  'issuer_id_alias_jwt' : string,
  'relying_party' : FrontendHostname,
  'identity_number' : IdentityNumber,
}
export type HeaderField = [string, string];
export interface HttpRequest {
  'url' : string,
  'method' : string,
  'body' : Uint8Array | number[],
  'headers' : Array<HeaderField>,
  'certificate_version' : [] | [number],
}
export interface HttpResponse {
  'body' : Uint8Array | number[],
  'headers' : Array<HeaderField>,
  'upgrade' : [] | [boolean],
  'status_code' : number,
}
export type Icrc3Value = { 'Int' : bigint } |
  { 'Map' : Array<[string, Icrc3Value]> } |
  { 'Nat' : bigint } |
  { 'Blob' : Uint8Array | number[] } |
  { 'Text' : string } |
  { 'Array' : Array<Icrc3Value> };
export interface IdAliasCredentials {
  'rp_id_alias_credential' : SignedIdAlias,
  'issuer_id_alias_credential' : SignedIdAlias,
}
export interface IdRegFinishArg {
  'name' : [] | [string],
  'authn_method' : AuthnMethodData,
}
export type IdRegFinishError = { 'NoRegistrationFlow' : null } |
  { 'UnexpectedCall' : { 'next_step' : RegistrationFlowNextStep } } |
  { 'InvalidAuthnMethod' : string } |
  { 'StorageError' : string };
export interface IdRegFinishResult { 'identity_number' : bigint }
export interface IdRegNextStepResult { 'next_step' : RegistrationFlowNextStep }
export type IdRegStartError = { 'InvalidCaller' : null } |
  { 'AlreadyInProgress' : null } |
  { 'RateLimitExceeded' : null };
export interface IdentityAnchorInfo {
  'name' : [] | [string],
  'created_at' : [] | [Timestamp],
  'devices' : Array<DeviceWithUsage>,
  'openid_credentials' : [] | [Array<OpenIdCredential>],
  'device_registration' : [] | [DeviceRegistrationInfo],
}
export interface IdentityAuthnInfo {
  'authn_methods' : Array<AuthnMethod>,
  'recovery_authn_methods' : Array<AuthnMethod>,
}
export interface IdentityInfo {
  'authn_methods' : Array<AuthnMethodData>,
  'metadata' : MetadataMapV2,
  'name' : [] | [string],
  'email_recovery' : [] | [Array<EmailRecoveryCredential>],
  'created_at' : [] | [Timestamp],
  'authn_method_registration' : [] | [AuthnMethodRegistrationInfo],
  'openid_credentials' : [] | [Array<OpenIdCredential>],
}
export type IdentityInfoError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export type IdentityMetadataReplaceError = {
    'InternalCanisterError' : string
  } |
  { 'Unauthorized' : Principal } |
  {
    'StorageSpaceExceeded' : {
      'space_required' : bigint,
      'space_available' : bigint,
    }
  };
export type IdentityNumber = bigint;
export interface IdentityPropertiesReplace { 'name' : [] | [string] }
export type IdentityPropertiesReplaceError = {
    'InternalCanisterError' : string
  } |
  { 'Unauthorized' : Principal } |
  { 'NameTooLong' : { 'limit' : bigint } } |
  {
    'StorageSpaceExceeded' : {
      'space_required' : bigint,
      'space_available' : bigint,
    }
  };
export interface InternetIdentityInit {
  'doh_config' : [] | [[] | [DohConfig]],
  'sso_credential_migration' : [] | [Array<SsoCredentialMigrationEntry>],
  'is_production' : [] | [boolean],
  'backend_canister_id' : [] | [Principal],
  'enable_dapps_explorer' : [] | [boolean],
  'assigned_user_number_range' : [] | [[bigint, bigint]],
  'new_flow_origins' : [] | [Array<string>],
  'dnssec_config' : [] | [[] | [DnssecConfig]],
  'sso_discoverable_domains' : [] | [Array<string>],
  'archive_config' : [] | [ArchiveConfig],
  'canister_creation_cycles_cost' : [] | [bigint],
  'analytics_config' : [] | [[] | [AnalyticsConfig]],
  'enable_dnssec_email_recovery' : [] | [boolean],
  'related_origins' : [] | [Array<string>],
  'openid_configs' : [] | [Array<OpenIdConfig>],
  'backend_origin' : [] | [string],
  'captcha_config' : [] | [CaptchaConfig],
  'dummy_auth' : [] | [[] | [DummyAuthConfig]],
  'register_rate_limit' : [] | [RateLimitConfig],
}
export interface InternetIdentityStats {
  'storage_layout_version' : number,
  'users_registered' : bigint,
  'assigned_user_number_range' : [bigint, bigint],
  'archive_info' : ArchiveInfo,
  'canister_creation_cycles_cost' : bigint,
  'event_aggregations' : Array<[string, Array<[string, bigint]>]>,
}
export type Iss = string;
export type JWT = string;
export type KeyType = { 'platform' : null } |
  { 'seed_phrase' : null } |
  { 'cross_platform' : null } |
  { 'unknown' : null } |
  { 'browser_storage_key' : null };
export type ListAvailableAttributesError = {
    'AuthorizationError' : Principal
  } |
  { 'ValidationError' : { 'problems' : Array<string> } };
export interface ListAvailableAttributesRequest {
  'attributes' : [] | [Array<string>],
  'identity_number' : IdentityNumber,
}
export type ListAvailableAttributesResponse = Array<
  [string, Uint8Array | number[]]
>;
export type LookupByRegistrationIdError = { 'InvalidRegistrationId' : string };
export type MetadataMap = Array<
  [
    string,
    { 'map' : MetadataMap } |
      { 'string' : string } |
      { 'bytes' : Uint8Array | number[] },
  ]
>;
export type MetadataMapV2 = Array<
  [
    string,
    { 'Map' : MetadataMapV2 } |
      { 'String' : string } |
      { 'Bytes' : Uint8Array | number[] },
  ]
>;
export interface OidcConfig {
  'openid_configuration' : [] | [string],
  'issuer' : [] | [string],
  'discovery_domain' : string,
  'client_id' : [] | [string],
}
export interface OpenIDRegFinishArg {
  'jwt' : JWT,
  'name' : string,
  'salt' : Salt,
}
export interface OpenIdConfig {
  'auth_uri' : string,
  'jwks_uri' : string,
  'logo' : string,
  'name' : string,
  'fedcm_uri' : [] | [string],
  'email_verification' : [] | [OpenIdEmailVerification],
  'issuer' : string,
  'auth_scope' : Array<string>,
  'seed_jwks' : [] | [Array<Array<[string, string]>>],
  'client_id' : string,
}
export interface OpenIdCredential {
  'aud' : Aud,
  'iss' : Iss,
  'sub' : Sub,
  'metadata' : MetadataMapV2,
  'sso_domain' : [] | [string],
  'sso_name' : [] | [string],
  'last_usage_timestamp' : [] | [Timestamp],
}
export type OpenIdCredentialAddError = {
    'OpenIdCredentialAlreadyRegistered' : null
  } |
  { 'InternalCanisterError' : string } |
  { 'JwtExpired' : null } |
  { 'Unauthorized' : Principal } |
  { 'JwtVerificationFailed' : null };
export type OpenIdCredentialKey = [Iss, Sub, Aud];
export type OpenIdCredentialRemoveError = { 'InternalCanisterError' : string } |
  { 'OpenIdCredentialNotFound' : null } |
  { 'Unauthorized' : Principal };
export type OpenIdDelegationError = { 'NoSuchDelegation' : null } |
  { 'NoSuchAnchor' : null } |
  { 'JwtExpired' : null } |
  { 'JwtVerificationFailed' : null };
export type OpenIdEmailVerification = { 'Google' : null } |
  { 'Unknown' : null } |
  { 'Microsoft' : null };
export interface OpenIdPrepareDelegationResponse {
  'user_key' : UserKey,
  'expiration' : Timestamp,
  'anchor_number' : UserNumber,
}
export interface PrepareAccountDelegation {
  'user_key' : UserKey,
  'expiration' : Timestamp,
}
export type PrepareAttributeError = { 'AuthorizationError' : Principal } |
  { 'ValidationError' : { 'problems' : Array<string> } } |
  { 'GetAccountError' : GetAccountError };
export interface PrepareAttributeRequest {
  'origin' : FrontendHostname,
  'attribute_keys' : Array<string>,
  'account_number' : [] | [AccountNumber],
  'identity_number' : IdentityNumber,
}
export interface PrepareAttributeResponse {
  'attributes' : Array<[string, Uint8Array | number[]]>,
  'issued_at_timestamp_ns' : Timestamp,
}
export type PrepareIcrc3AttributeError = { 'AuthorizationError' : Principal } |
  { 'ValidationError' : { 'problems' : Array<string> } } |
  { 'GetAccountError' : GetAccountError } |
  { 'AttributeMismatch' : { 'problems' : Array<string> } };
export interface PrepareIcrc3AttributeRequest {
  'unmapped_origin' : [] | [FrontendHostname],
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'attributes' : Array<AttributeSpec>,
  'nonce' : Uint8Array | number[],
  'identity_number' : IdentityNumber,
}
export interface PrepareIcrc3AttributeResponse {
  'message' : Uint8Array | number[],
}
export type PrepareIdAliasError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export interface PrepareIdAliasRequest {
  'issuer' : FrontendHostname,
  'relying_party' : FrontendHostname,
  'identity_number' : IdentityNumber,
}
export interface PreparedIdAlias {
  'rp_id_alias_jwt' : string,
  'issuer_id_alias_jwt' : string,
  'canister_sig_pk_der' : PublicKey,
}
export type PublicKey = Uint8Array | number[];
export interface PublicKeyAuthn { 'pubkey' : PublicKey }
export type Purpose = { 'authentication' : null } |
  { 'recovery' : null };
export interface RateLimitConfig {
  'max_tokens' : bigint,
  'time_per_token_ns' : bigint,
}
export type RegisterResponse = { 'bad_challenge' : null } |
  { 'canister_full' : null } |
  { 'registered' : { 'user_number' : UserNumber } };
export type RegistrationFlowNextStep = {
    'CheckCaptcha' : { 'captcha_png_base64' : string }
  } |
  { 'Finish' : null };
export type RegistrationId = string;
export interface Rrsig {
  'algorithm' : number,
  'signature' : Uint8Array | number[],
  'original_ttl' : number,
  'signer_name' : Uint8Array | number[],
  'labels' : number,
  'inception' : number,
  'expiration' : number,
  'key_tag' : number,
  'type_covered' : number,
}
export type Salt = Uint8Array | number[];
export type SessionKey = PublicKey;
export type SetDefaultAccountError = {
    'NoSuchOrigin' : { 'anchor_number' : UserNumber }
  } |
  { 'NoSuchAnchor' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  {
    'NoSuchAccount' : {
      'origin' : FrontendHostname,
      'anchor_number' : UserNumber,
    }
  };
export interface SignedDelegation {
  'signature' : Uint8Array | number[],
  'delegation' : Delegation,
}
export interface SignedIdAlias {
  'credential_jws' : string,
  'id_alias' : Principal,
  'id_dapp' : Principal,
}
export interface SignedRRset {
  'ttl' : number,
  'name' : Uint8Array | number[],
  'rdata' : Array<Uint8Array | number[]>,
  'rrsig' : Rrsig,
  'rtype' : number,
}
export interface SmtpAddress { 'domain' : string, 'user' : string }
export interface SmtpEnvelope {
  'to' : Array<SmtpAddress>,
  'from' : SmtpAddress,
}
export interface SmtpHeader { 'value' : string, 'name' : string }
export interface SmtpMessage {
  'body' : Uint8Array | number[],
  'headers' : Array<SmtpHeader>,
}
export interface SmtpRequest {
  'envelope' : [] | [SmtpEnvelope],
  'message' : [] | [SmtpMessage],
  'gateway_flags' : [] | [Array<string>],
  'message_id' : [] | [string],
}
export interface SmtpRequestError { 'code' : bigint, 'message' : string }
export type SmtpResponse = { 'Ok' : {} } |
  { 'Err' : SmtpRequestError };
export interface SsoCredentialMigrationEntry {
  'name' : [] | [string],
  'issuer' : string,
  'discovery_domain' : string,
  'client_id' : string,
}
export interface StreamingCallbackHttpResponse {
  'token' : [] | [Token],
  'body' : Uint8Array | number[],
}
export type StreamingStrategy = {
    'Callback' : { 'token' : Token, 'callback' : [Principal, string] }
  };
export type Sub = string;
export type Timestamp = bigint;
export type Token = {};
export type UpdateAccountError = { 'AccountLimitReached' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  { 'NameTooLong' : null };
export type UserKey = PublicKey;
export type UserNumber = bigint;
export type VerificationPath = { 'Doh' : null } |
  { 'Dnssec' : null };
export type VerifyTentativeDeviceResponse = {
    'device_registration_mode_off' : null
  } |
  { 'verified' : null } |
  { 'wrong_code' : { 'retries_left' : number } } |
  { 'no_device_to_verify' : null };
export interface WebAuthn {
  'pubkey' : PublicKey,
  'aaguid' : [] | [Aaguid],
  'credential_id' : CredentialId,
}
export interface WebAuthnCredential {
  'pubkey' : PublicKey,
  'credential_id' : CredentialId,
}
export interface _SERVICE {
  'acknowledge_entries' : ActorMethod<[bigint], undefined>,
  'add' : ActorMethod<[UserNumber, DeviceData], undefined>,
  'add_discoverable_oidc_config' : ActorMethod<
    [DiscoverableOidcConfig],
    undefined
  >,
  'add_tentative_device' : ActorMethod<
    [UserNumber, DeviceData],
    AddTentativeDeviceResponse
  >,
  'authn_method_add' : ActorMethod<
    [IdentityNumber, AuthnMethodData],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodAddError }
  >,
  'authn_method_confirm' : ActorMethod<
    [IdentityNumber, string],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodConfirmationError }
  >,
  'authn_method_metadata_replace' : ActorMethod<
    [IdentityNumber, PublicKey, MetadataMapV2],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodMetadataReplaceError }
  >,
  'authn_method_register' : ActorMethod<
    [IdentityNumber, AuthnMethodData],
    { 'Ok' : AuthnMethodConfirmationCode } |
      { 'Err' : AuthnMethodRegisterError }
  >,
  'authn_method_registration_mode_enter' : ActorMethod<
    [IdentityNumber, [] | [RegistrationId]],
    { 'Ok' : { 'expiration' : Timestamp } } |
      { 'Err' : AuthnMethodRegistrationModeEnterError }
  >,
  'authn_method_registration_mode_exit' : ActorMethod<
    [IdentityNumber, [] | [AuthnMethodData]],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodRegistrationModeExitError }
  >,
  'authn_method_remove' : ActorMethod<
    [IdentityNumber, PublicKey],
    { 'Ok' : null } |
      { 'Err' : null }
  >,
  'authn_method_replace' : ActorMethod<
    [IdentityNumber, PublicKey, AuthnMethodData],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodReplaceError }
  >,
  'authn_method_security_settings_replace' : ActorMethod<
    [IdentityNumber, PublicKey, AuthnMethodSecuritySettings],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodSecuritySettingsReplaceError }
  >,
  'authn_method_session_info' : ActorMethod<
    [IdentityNumber],
    [] | [AuthnMethodSessionInfo]
  >,
  'authn_method_session_register' : ActorMethod<
    [IdentityNumber],
    { 'Ok' : AuthnMethodConfirmationCode } |
      { 'Err' : AuthnMethodRegisterError }
  >,
  'check_captcha' : ActorMethod<
    [CheckCaptchaArg],
    { 'Ok' : IdRegNextStepResult } |
      { 'Err' : CheckCaptchaError }
  >,
  'config' : ActorMethod<[], InternetIdentityInit>,
  'create_account' : ActorMethod<
    [UserNumber, FrontendHostname, string],
    { 'Ok' : AccountInfo } |
      { 'Err' : CreateAccountError }
  >,
  'create_challenge' : ActorMethod<[], Challenge>,
  'deploy_archive' : ActorMethod<[Uint8Array | number[]], DeployArchiveResult>,
  'discovered_oidc_configs' : ActorMethod<[], Array<OidcConfig>>,
  'email_recovery_credential_prepare_add' : ActorMethod<
    [IdentityNumber, EmailRecoveryDnsInput],
    { 'Ok' : EmailRecoveryChallenge } |
      { 'Err' : EmailRecoveryError }
  >,
  'email_recovery_credential_remove' : ActorMethod<
    [IdentityNumber, string],
    { 'Ok' : null } |
      { 'Err' : EmailRecoveryError }
  >,
  'email_recovery_diagnostics' : ActorMethod<
    [string],
    [] | [EmailRecoveryDiagnostics]
  >,
  'email_recovery_get_delegation' : ActorMethod<
    [EmailRecoveryGetDelegationArgs],
    { 'Ok' : SignedDelegation } |
      { 'Err' : EmailRecoveryError }
  >,
  'email_recovery_prepare_delegation' : ActorMethod<
    [EmailRecoveryDnsInput, SessionKey],
    { 'Ok' : EmailRecoveryChallenge } |
      { 'Err' : EmailRecoveryError }
  >,
  'email_recovery_resolve_via_doh' : ActorMethod<
    [EmailRecoveryResolveViaDohArg],
    { 'Ok' : null } |
      { 'Err' : EmailRecoveryError }
  >,
  'email_recovery_status' : ActorMethod<[string], EmailRecoveryStatus>,
  'email_recovery_submit_dkim_leaf' : ActorMethod<
    [EmailRecoverySubmitDkimLeafArg],
    { 'Ok' : null } |
      { 'Err' : EmailRecoveryError }
  >,
  'enter_device_registration_mode' : ActorMethod<[UserNumber], Timestamp>,
  'exit_device_registration_mode' : ActorMethod<[UserNumber], undefined>,
  'fetch_entries' : ActorMethod<[], Array<BufferedArchiveEntry>>,
  'get_account_delegation' : ActorMethod<
    [UserNumber, FrontendHostname, [] | [AccountNumber], SessionKey, Timestamp],
    { 'Ok' : SignedDelegation } |
      { 'Err' : AccountDelegationError }
  >,
  'get_accounts' : ActorMethod<
    [UserNumber, FrontendHostname],
    { 'Ok' : Array<AccountInfo> } |
      { 'Err' : GetAccountsError }
  >,
  'get_anchor_credentials' : ActorMethod<[UserNumber], AnchorCredentials>,
  'get_anchor_info' : ActorMethod<[UserNumber], IdentityAnchorInfo>,
  'get_attributes' : ActorMethod<
    [GetAttributesRequest],
    { 'Ok' : CertifiedAttributes } |
      { 'Err' : GetAttributesError }
  >,
  'get_default_account' : ActorMethod<
    [UserNumber, FrontendHostname],
    { 'Ok' : AccountInfo } |
      { 'Err' : GetDefaultAccountError }
  >,
  'get_delegation' : ActorMethod<
    [UserNumber, FrontendHostname, SessionKey, Timestamp],
    GetDelegationResponse
  >,
  'get_icrc3_attributes' : ActorMethod<
    [GetIcrc3AttributeRequest],
    { 'Ok' : GetIcrc3AttributeResponse } |
      { 'Err' : GetIcrc3AttributeError }
  >,
  'get_id_alias' : ActorMethod<
    [GetIdAliasRequest],
    { 'Ok' : IdAliasCredentials } |
      { 'Err' : GetIdAliasError }
  >,
  'get_principal' : ActorMethod<[UserNumber, FrontendHostname], Principal>,
  'http_request' : ActorMethod<[HttpRequest], HttpResponse>,
  'identity_authn_info' : ActorMethod<
    [IdentityNumber],
    { 'Ok' : IdentityAuthnInfo } |
      { 'Err' : null }
  >,
  'identity_info' : ActorMethod<
    [IdentityNumber],
    { 'Ok' : IdentityInfo } |
      { 'Err' : IdentityInfoError }
  >,
  'identity_metadata_replace' : ActorMethod<
    [IdentityNumber, MetadataMapV2],
    { 'Ok' : null } |
      { 'Err' : IdentityMetadataReplaceError }
  >,
  'identity_properties_replace' : ActorMethod<
    [IdentityNumber, IdentityPropertiesReplace],
    { 'Ok' : null } |
      { 'Err' : IdentityPropertiesReplaceError }
  >,
  'identity_registration_finish' : ActorMethod<
    [IdRegFinishArg],
    { 'Ok' : IdRegFinishResult } |
      { 'Err' : IdRegFinishError }
  >,
  'identity_registration_start' : ActorMethod<
    [],
    { 'Ok' : IdRegNextStepResult } |
      { 'Err' : IdRegStartError }
  >,
  'init_salt' : ActorMethod<[], undefined>,
  'list_available_attributes' : ActorMethod<
    [ListAvailableAttributesRequest],
    { 'Ok' : ListAvailableAttributesResponse } |
      { 'Err' : ListAvailableAttributesError }
  >,
  'lookup' : ActorMethod<[UserNumber], Array<DeviceData>>,
  'lookup_by_registration_mode_id' : ActorMethod<
    [RegistrationId],
    [] | [IdentityNumber]
  >,
  'lookup_caller_identity_by_recovery_phrase' : ActorMethod<
    [],
    [] | [IdentityNumber]
  >,
  'lookup_device_key' : ActorMethod<
    [Uint8Array | number[]],
    [] | [DeviceKeyWithAnchor]
  >,
  'openid_credential_add' : ActorMethod<
    [IdentityNumber, JWT, Salt],
    { 'Ok' : null } |
      { 'Err' : OpenIdCredentialAddError }
  >,
  'openid_credential_remove' : ActorMethod<
    [IdentityNumber, OpenIdCredentialKey],
    { 'Ok' : null } |
      { 'Err' : OpenIdCredentialRemoveError }
  >,
  'openid_get_delegation' : ActorMethod<
    [JWT, Salt, SessionKey, Timestamp],
    { 'Ok' : SignedDelegation } |
      { 'Err' : OpenIdDelegationError }
  >,
  'openid_identity_registration_finish' : ActorMethod<
    [OpenIDRegFinishArg],
    { 'Ok' : IdRegFinishResult } |
      { 'Err' : IdRegFinishError }
  >,
  'openid_prepare_delegation' : ActorMethod<
    [JWT, Salt, SessionKey],
    { 'Ok' : OpenIdPrepareDelegationResponse } |
      { 'Err' : OpenIdDelegationError }
  >,
  'prepare_account_delegation' : ActorMethod<
    [
      UserNumber,
      FrontendHostname,
      [] | [AccountNumber],
      SessionKey,
      [] | [bigint],
    ],
    { 'Ok' : PrepareAccountDelegation } |
      { 'Err' : AccountDelegationError }
  >,
  'prepare_attributes' : ActorMethod<
    [PrepareAttributeRequest],
    { 'Ok' : PrepareAttributeResponse } |
      { 'Err' : PrepareAttributeError }
  >,
  'prepare_delegation' : ActorMethod<
    [UserNumber, FrontendHostname, SessionKey, [] | [bigint]],
    [UserKey, Timestamp]
  >,
  'prepare_icrc3_attributes' : ActorMethod<
    [PrepareIcrc3AttributeRequest],
    { 'Ok' : PrepareIcrc3AttributeResponse } |
      { 'Err' : PrepareIcrc3AttributeError }
  >,
  'prepare_id_alias' : ActorMethod<
    [PrepareIdAliasRequest],
    { 'Ok' : PreparedIdAlias } |
      { 'Err' : PrepareIdAliasError }
  >,
  'register' : ActorMethod<
    [DeviceData, ChallengeResult, [] | [Principal]],
    RegisterResponse
  >,
  'remove' : ActorMethod<[UserNumber, DeviceKey], undefined>,
  'replace' : ActorMethod<[UserNumber, DeviceKey, DeviceData], undefined>,
  'set_default_account' : ActorMethod<
    [UserNumber, FrontendHostname, [] | [AccountNumber]],
    { 'Ok' : AccountInfo } |
      { 'Err' : SetDefaultAccountError }
  >,
  'smtp_request' : ActorMethod<[SmtpRequest], SmtpResponse>,
  'smtp_request_validate' : ActorMethod<[SmtpRequest], SmtpResponse>,
  'stats' : ActorMethod<[], InternetIdentityStats>,
  'update' : ActorMethod<[UserNumber, DeviceKey, DeviceData], undefined>,
  'update_account' : ActorMethod<
    [UserNumber, FrontendHostname, [] | [AccountNumber], AccountUpdate],
    { 'Ok' : AccountInfo } |
      { 'Err' : UpdateAccountError }
  >,
  'verify_tentative_device' : ActorMethod<
    [UserNumber, string],
    VerifyTentativeDeviceResponse
  >,
  'whoami' : ActorMethod<[], Principal>,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
