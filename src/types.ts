import type {
  MailType,
  DeliveryType,
  UnsubscribeMode,
  EventType,
  MessageStatus,
  DnsRecordStatus,
  DnsRecordType,
  BroadcastStatus,
  AttachmentDisposition,
  TemplateMode,
  BatchValidationMode,
  SuppressionReason,
  WebhookEvent,
} from "./enums.js";

export interface ChannelDetailsResponse {
  id?: string;
  name?: string;
  deliveryType?: DeliveryType;
  createdAt?: string;
  updatedAt?: string;
  tracking?: ChannelTracking;
  unsubscribeMode?: UnsubscribeMode;
}

export interface ChannelBasicResponse {
  id?: string;
  name?: string;
  deliveryType?: DeliveryType;
  createdAt?: string;
}

export interface ChannelTracking {
  links: boolean;
  opens: boolean;
}

export interface CreateChannelRequest {
  name: string;
  deliveryType: DeliveryType;
  tracking?: CreateChannelTracking;
  unsubscribeMode?: UnsubscribeMode;
}

export interface CreateChannelTracking {
  links?: boolean;
  opens?: boolean;
}

export interface ValidationError {
  message: string;
}

export interface ErrorResponse {
  type?: string;
  title?: string;
  instance?: string;
  status?: number;
  code?: string;
  detail?: string;
  requestId?: string;
  errors?: Record<string, ValidationError[]>;
}

export interface PaginationResultOfChannelBasicResponse {
  results: ChannelBasicResponse[];
  totalCount: number;
}

export interface UpdateChannelRequest {
  name?: string;
  deliveryType?: DeliveryType;
  tracking?: UpdateChannelTracking;
  unsubscribeMode?: UnsubscribeMode;
}

export interface UpdateChannelTracking {
  links?: boolean;
  opens?: boolean;
}

export interface ActivityMailAddress {
  email: string;
  name?: string;
}

export interface ActivityEvent {
  eventId: string;
  messageId: string;
  channelId: string;
  mailType: "transactional" | "broadcast";
  mailSource?: "api" | "smtp";
  eventType: EventType;
  timestamp: string;
  subject: string;
  recipients: string[];
  tags?: string[];
  metadata?: Record<string, string>;
  details?: Record<string, unknown>;
}

export interface PaginatedEventsResponse {
  cursor?: string;
  after?: number;
  totalCount: number;
  results: ActivityEvent[];
}

export interface PaginatedMessagesResponse {
  cursor?: string;
  after?: number;
  totalCount: number;
  results: Message[];
}

export interface Message {
  messageId: string;
  channelId: string;
  timestamp: string;
  mailType: "transactional" | "broadcast";
  mailSource: "api" | "smtp";
  deliveryType: "live" | "sandbox";
  status: MessageStatus;
  subject: string;
  recipients: string[];
  tags?: string[];
  statistics: MessageStatistics;
}

export interface MessageStatistics {
  delivered: number;
  bounced: number;
  opened: number;
  clicked: number;
  complained: number;
  unsubscribed: number;
}

export interface MessageDetailsResponse {
  messageId: string;
  channelId: string;
  timestamp: string;
  mailType: "transactional" | "broadcast";
  mailSource: "api" | "smtp";
  deliveryType: "live" | "sandbox";
  status: MessageStatus;
  subject: string;
  from: ActivityMailAddress;
  to: ActivityMailAddress[];
  cc?: ActivityMailAddress[];
  bcc?: ActivityMailAddress[];
  replyTo?: ActivityMailAddress[];
  text?: string;
  html?: string;
  body?: string;
  tags?: string[];
  headers?: Record<string, string>;
  metadata?: Record<string, string>;
  attachments?: {
    fileName?: string;
    disposition?: "inline" | "attachment";
    size?: number;
  }[];
  tracking: { links?: boolean; opens?: boolean };
  events: {
    eventId?: string;
    eventType?: EventType;
    timestamp?: string;
    recipients?: string[];
    details?: Record<string, unknown>;
  }[];
  statistics?: MessageStatistics;
}

export interface CreateDomainRequest {
  name: string;
  channelIds?: string[];
  enableCustomTracking?: boolean;
}

export interface DnsRecordResponse {
  type?: DnsRecordType;
  host?: string;
  value?: string;
  status?: DnsRecordStatus;
  lastCheckedAt?: string;
}

export interface DnsRecordsResponse {
  domainKeyActive?: DnsRecordResponse;
  domainKeyPending?: DnsRecordResponse;
  returnPath?: DnsRecordResponse[];
  tracking?: DnsRecordResponse;
}

export interface DomainChannelResponse {
  id: string;
  name: string;
  deliveryType: DeliveryType;
  deleted?: boolean;
}

export interface DomainResponse {
  id: string;
  createdAt: string;
  name: string;
  verified: boolean;
  channels?: DomainChannelResponse[];
}

export interface DomainWithDnsResponse {
  id: string;
  createdAt: string;
  name: string;
  verified: boolean;
  channels?: DomainChannelResponse[];
  dnsRecords: DnsRecordsResponse;
}

export interface PaginatedResponseOfDomainResponse {
  totalCount: number;
  results: DomainResponse[];
}

export interface UpdateDomainRequest {
  channelIds?: string[];
  enableCustomTracking?: boolean;
}

export interface MailAddress {
  email: string;
  name?: string;
}

export interface Attachment {
  content: string;
  contentId?: string;
  contentType?: string;
  fileName: string;
  disposition: AttachmentDisposition;
}

export interface SendBroadcastRequest {
  from: MailAddress;
  replyTo?: MailAddress[];
  template: {
    id?: string;
    subject?: string;
    html?: string;
    text?: string;
    inlineStyles?: boolean;
    data?: Record<string, unknown>;
    mode?: TemplateMode;
  };
  tracking?: { opens?: boolean; links?: boolean };
  attachments?: Attachment[];
  tags?: string[];
  headers?: Record<string, string>;
  metadata?: Record<string, string>;
  messages: {
    to?: MailAddress[];
    cc?: MailAddress[];
    bcc?: MailAddress[];
    tags?: string[];
    headers?: Record<string, string>;
    metadata?: Record<string, string>;
    data?: Record<string, unknown>;
  }[];
}

export interface SendBroadcastResponse {
  status?: string;
  broadcastId?: string;
}

export interface SendMessageRequest {
  from: MailAddress;
  to: MailAddress[];
  cc?: MailAddress[];
  bcc?: MailAddress[];
  replyTo?: MailAddress[];
  subject?: string;
  html?: string;
  text?: string;
  template?: {
    id?: string;
    subject?: string;
    html?: string;
    text?: string;
    inlineStyles?: boolean;
    data?: Record<string, unknown>;
    mode?: TemplateMode;
  };
  tracking?: { opens?: boolean; links?: boolean };
  attachments?: Attachment[];
  tags?: string[];
  headers?: Record<string, string>;
  metadata?: Record<string, string>;
}

export type SendMessageResponse =
  | (SendMessageAcceptedResponse & { status: "accepted" | "delayed" })
  | (SendMessageFailedResponse & { status: "failed" });

export interface SendMessageAcceptedResponse {
  status?: string;
  messageId?: string;
  suppressions?: string[];
}

export interface SendMessageFailedResponse {
  status: string;
  errorCode: string;
  errorMessage: string;
  errors?: Record<string, ValidationError[]>;
}

export interface SendMessageBatchRequest {
  validation?: BatchValidationMode;
  requests: SendMessageRequest[];
}

export interface SendMessageBatchResponse {
  responses: SendMessageResponse[];
}

export interface BroadcastResponse {
  id: string;
  createdAt: string;
  status: BroadcastStatus;
  subject: string;
  completion: string;
  messages: number;
}

export interface BroadcastDetailsResponse {
  id: string;
  createdAt: string;
  status: BroadcastStatus;
  subject: string;
  completion: string;
  messages: number;
  failed: number;
  suppressed: number;
  content: BroadcastContent;
  tracking: BroadcastTracking;
  statistics: BroadcastStatistics;
}

export interface BroadcastContent {
  from?: MailAddress;
  replyTo?: MailAddress[];
  template?: { subject?: string; html?: string; text?: string };
  attachments?: {
    fileName?: string;
    disposition?: AttachmentDisposition;
    size?: number;
  }[];
  tags?: string[];
  headers?: Record<string, string>;
  metadata?: Record<string, string>;
}

export interface BroadcastTracking {
  opens: boolean;
  links: boolean;
}

export interface BroadcastStatistics {
  sent: number;
  delivered: number;
  bounced: number;
  opened: number;
  clicked: number;
  complained: number;
  unsubscribed: number;
}

export interface BroadcastFailureResponse {
  recipients: RecipientHeaders;
  messageIndex: number;
  errorCode: string;
  errorMessage: string;
}

export interface RecipientHeaders {
  to: MailAddress[];
  cc?: MailAddress[];
  bcc?: MailAddress[];
}

export interface PaginatedResponseOfBroadcast {
  totalCount: number;
  results: BroadcastResponse[];
}

export interface PaginatedResponseOfBroadcastFailure {
  totalCount: number;
  results: BroadcastFailureResponse[];
}

export interface PaginatedResponseOfBroadcastSuppression {
  totalCount: number;
  results: string[];
}

export interface DeliveryStats {
  sent?: number;
  delivered?: number;
  opened?: number;
  clicked?: number;
  bounced?: number;
  unsubscribed?: number;
  complained?: number;
}

export interface StatisticsTotalsResponse {
  transactional?: DeliveryStats;
  broadcast?: DeliveryStats;
}

export interface StatisticsDailyResponse {
  results?: {
    timestamp?: string;
    transactional?: DeliveryStats;
    broadcast?: DeliveryStats;
  }[];
}

export interface StatisticsHourlyResponse {
  results?: {
    timestamp?: string;
    transactional?: DeliveryStats;
    broadcast?: DeliveryStats;
  }[];
}

export interface PaginatedResponseOfSuppressionResponse {
  totalCount: number;
  results: SuppressionResponse[];
}

export interface SuppressionResponse {
  email: string;
  reason: SuppressionReason;
  createdAt: string;
}

export interface CreateSuppressionsRequest {
  channelId: string;
  mailType: MailType;
  emails: string[];
}

export interface CreateSuppressionsResponse {
  results: SuppressionResult[];
}

export interface SuppressionResult {
  email: string;
  success: boolean;
  message?: string;
}

export interface RemoveSuppressionsRequest {
  channelId: string;
  mailType: MailType;
  emails: string[];
}

export interface RemoveSuppressionsResponse {
  results: RemoveSuppressionResult[];
}

export interface RemoveSuppressionResult {
  email: string;
  success: boolean;
  message?: string;
}

export interface CreateTemplateRequest {
  name: string;
  subject: string;
  html?: string;
  mjml?: string;
  text?: string;
  channelIds?: string[];
}

export interface UpdateTemplateRequest {
  name?: string;
  subject?: string;
  /** Send null to clear it; leave it out to leave it as it is. */
  html?: string | null;
  /** Send null to clear it; leave it out to leave it as it is. */
  mjml?: string | null;
  /** Send null to clear it; leave it out to leave it as it is. */
  text?: string | null;
  /** Send null to clear it; leave it out to leave it as it is. */
  channelIds?: string[] | null;
  version?: number;
}

export interface RenderTemplateRequest {
  inlineStyles?: boolean;
  data?: Record<string, unknown>;
}

export interface RenderDraftRequest {
  subject: string;
  html?: string;
  mjml?: string;
  text?: string;
  inlineStyles?: boolean;
  data?: Record<string, unknown>;
}

export interface TemplateResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  version: number;
  name: string;
  subject: string;
  html?: string;
  mjml?: string;
  text?: string;
  channelIds?: string[];
}

export interface TemplateSummaryResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  subject: string;
  channelIds?: string[];
}

export interface RenderTemplateResponse {
  subject: string;
  html?: string;
  text?: string;
}

export interface PaginatedResponseOfTemplateSummaryResponse {
  totalCount: number;
  results: TemplateSummaryResponse[];
}

export interface CreateWebhookRequest {
  url: string;
  events: WebhookEvent[];
  channelId?: string;
  additionalHeaders?: WebhookHeader[];
  enabled?: boolean;
}

export interface WebhookHeader {
  name: string;
  value: string;
}

export interface PaginationResultOfWebhookResponse {
  results: WebhookResponse[];
  totalCount: number;
}

export interface UpdateWebhookRequest {
  url?: string;
  events?: WebhookEvent[];
  /** Send null to clear it; leave it out to leave it as it is. */
  channelId?: string | null;
  /** Send null to clear it; leave it out to leave it as it is. */
  additionalHeaders?: WebhookHeader[] | null;
  enabled?: boolean;
}

export interface WebhookResponse {
  id?: string;
  channelId?: string;
  url?: string;
  payloadSigningKey?: string;
  enabled?: boolean;
  additionalHeaders?: WebhookHeader[];
  events?: WebhookEvent[];
  lastResponse?: WebhookLastResponse;
}

export interface WebhookLastResponse {
  statusCode?: number;
  error?: string;
  at?: string;
}

export interface WebhookPayloadCommon {
  timestamp?: string;
}

export interface DeliveryWebhookPayloadCommon {
  messageId?: string;
  channelId?: string;
  mailType?: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp?: string;
}

export interface MessageAcceptedWebhookPayload {
  eventType: "message-accepted";
  recipients: string[];
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface MessageProcessedWebhookPayload {
  eventType: "message-processed";
  recipients: string[];
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface EmailDeliveredWebhookPayload {
  eventType: "email-delivered";
  details?: DeliveredDetails;
  recipient: string;
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface EmailBouncedWebhookPayload {
  eventType: "email-bounced";
  details?: BouncedDetails;
  recipient: string;
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface EmailOpenedWebhookPayload {
  eventType: "email-opened";
  details?: OpenedDetails;
  recipient: string;
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface LinkClickedWebhookPayload {
  eventType: "link-clicked";
  details?: ClickedDetails;
  recipient: string;
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface RecipientComplainedWebhookPayload {
  eventType: "recipient-complained";
  details?: ComplainedDetails;
  recipient: string;
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface RecipientUnsubscribedWebhookPayload {
  eventType: "recipient-unsubscribed";
  details?: UnsubscribedDetails;
  recipient: string;
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface RecipientResubscribedWebhookPayload {
  eventType: "recipient-resubscribed";
  details?: ResubscribedDetails;
  recipient: string;
  messageId: string;
  channelId: string;
  mailType: MailType;
  subject?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface RecipientEventFields {
  recipient: string;
}

export interface ClientDetails {
  family?: string;
  version?: string;
}

export interface DeviceDetails {
  brand?: string;
  family?: string;
  model?: string;
}

export interface EngagementDetails {
  ip?: string;
  country?: string;
  countryCode?: string;
  client?: ClientDetails;
  device?: DeviceDetails;
}

export interface DeliveredDetails {
  response?: string;
}

export interface BouncedDetails {
  type?: string;
  subType?: string;
  code?: string;
}

export interface OpenedDetails {
  ip?: string;
  country?: string;
  countryCode?: string;
  client?: ClientDetails;
  device?: DeviceDetails;
}

export interface ClickedDetails {
  link?: string;
  ip?: string;
  country?: string;
  countryCode?: string;
  client?: ClientDetails;
  device?: DeviceDetails;
}

export interface ComplainedDetails {
  type?: string;
}

export interface UnsubscribedDetails {
  ip?: string;
}

export interface ResubscribedDetails {
  ip?: string;
}

export interface DomainPayloadCommon {
  domainId?: string;
  domainName?: string;
  dnsRecordHost?: string;
  timestamp?: string;
}

export interface DomainKeyVerifiedPayload {
  eventType: "domain-key-verified";
  domainId: string;
  domainName: string;
  dnsRecordHost: string;
  timestamp: string;
}

export interface DomainKeyVerificationFailedPayload {
  eventType: "domain-key-verification-failed";
  domainId: string;
  domainName: string;
  dnsRecordHost: string;
  timestamp: string;
}

export interface ReturnPathDomainVerifiedPayload {
  eventType: "return-path-domain-verified";
  domainId: string;
  domainName: string;
  dnsRecordHost: string;
  timestamp: string;
}

export interface ReturnPathDomainVerificationFailedPayload {
  eventType: "return-path-domain-verification-failed";
  domainId: string;
  domainName: string;
  dnsRecordHost: string;
  timestamp: string;
}
