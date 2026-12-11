import { Client } from "./core/client.js";
import { ApiError } from "./core/api-error.js";
import { Channels } from "./resources/channels.js";
import { Activity } from "./resources/activity.js";
import { Domains } from "./resources/domains.js";
import { Sending } from "./resources/sending.js";
import { Broadcasts } from "./resources/broadcasts.js";
import { Statistics } from "./resources/statistics.js";
import { Suppressions } from "./resources/suppressions.js";
import { Templates } from "./resources/templates.js";
import { Webhooks } from "./resources/webhooks.js";
import { MailType } from "./enums.js";
import { DeliveryType } from "./enums.js";
import { UnsubscribeMode } from "./enums.js";
import { EventType } from "./enums.js";
import { MessageStatus } from "./enums.js";
import { DnsRecordStatus } from "./enums.js";
import { DnsRecordType } from "./enums.js";
import { BroadcastStatus } from "./enums.js";
import { AttachmentDisposition } from "./enums.js";
import { TemplateMode } from "./enums.js";
import { BatchValidationMode } from "./enums.js";
import { SuppressionReason } from "./enums.js";
import { WebhookEvent } from "./enums.js";

export type { ClientConfig } from "./core/client.js";
export { ApiError } from "./core/api-error.js";
export type { WebhookSignatureErrorCode } from "./utils/webhook-signatures.js";
export {
  SUPPORTED_WEBHOOK_SIGNATURE_VERSIONS,
  WebhookSignatureError,
  verifyWebhookSignature,
  getWebhookSignature,
} from "./utils/webhook-signatures.js";
export * from "./types.js";
export * from "./enums.js";

interface HeloOptions {
  baseUrl?: string;
  fetch?: typeof fetch;
  /** Retries after a network failure, timeout, 408, 429 or 5xx; 0 disables them. Defaults to 2. */
  maxRetries?: number;
  /** Seconds each attempt may take before it is abandoned (and retried); 0 disables it. Defaults to 30. */
  timeout?: number;
}

class Helo {
  readonly channels: Channels;
  readonly activity: Activity;
  readonly domains: Domains;
  readonly sending: Sending;
  readonly broadcasts: Broadcasts;
  readonly statistics: Statistics;
  readonly suppressions: Suppressions;
  readonly templates: Templates;
  readonly webhooks: Webhooks;

  /**
   * @param apiKey - API key for authentication
   * @param options - Configuration options
   */
  constructor(apiKey: string, options: HeloOptions = {}) {
    if (!apiKey) {
      throw new Error(
        'Helo requires an API key. Pass it as the first argument: new Helo("your-api-key")',
      );
    }

    const client = new Client({
      apiKey,
      baseUrl: options.baseUrl || "https://api.helohq.com",
      fetch: options.fetch,
      maxRetries: options.maxRetries,
      timeout: options.timeout,
      userAgent: "helo-email-sdk/2.2.0",
    });

    this.channels = new Channels(client);
    this.activity = new Activity(client);
    this.domains = new Domains(client);
    this.sending = new Sending(client);
    this.broadcasts = new Broadcasts(client);
    this.statistics = new Statistics(client);
    this.suppressions = new Suppressions(client);
    this.templates = new Templates(client);
    this.webhooks = new Webhooks(client);
  }

  static ApiError = ApiError;
  static MailType = MailType;
  static DeliveryType = DeliveryType;
  static UnsubscribeMode = UnsubscribeMode;
  static EventType = EventType;
  static MessageStatus = MessageStatus;
  static DnsRecordStatus = DnsRecordStatus;
  static DnsRecordType = DnsRecordType;
  static BroadcastStatus = BroadcastStatus;
  static AttachmentDisposition = AttachmentDisposition;
  static TemplateMode = TemplateMode;
  static BatchValidationMode = BatchValidationMode;
  static SuppressionReason = SuppressionReason;
  static WebhookEvent = WebhookEvent;
}

export default Helo;
