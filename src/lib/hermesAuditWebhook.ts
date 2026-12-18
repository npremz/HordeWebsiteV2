import { createHmac, randomUUID } from 'node:crypto';

/**
 * Relaie les demandes d'audit du formulaire de contact vers Hermes (webhook `audit-request`).
 *
 * Inerte tant que HERMES_AUDIT_WEBHOOK_URL et HERMES_AUDIT_WEBHOOK_SECRET ne sont pas définies.
 * Signature « generic V2 » de Hermes : HMAC-SHA256 hex de `<timestamp>.<body>`,
 * en-têtes X-Webhook-Timestamp + X-Webhook-Signature-V2.
 * N'échoue jamais : une erreur est journalisée, le formulaire répond normalement.
 */

export interface AuditRequestInput {
  besoin?: string;
  besoinLabel?: string | null;
  nom?: string;
  email: string;
  societe?: string;
  siteUrl?: string;
  objectif?: string;
  format?: string;
  formatLabel?: string | null;
  source?: {
    type?: string;
    pagePath?: string;
    serviceSlug?: string;
  };
}

export type AuditWebhookResult = 'skipped' | 'sent' | 'failed';

const AUDIT_BESOIN = 'audit-offert';
const AUDIT_MENTION = /audit/i;

export const auditTrigger = (data: AuditRequestInput): 'besoin' | 'mention' | null => {
  if (data.besoin === AUDIT_BESOIN) return 'besoin';
  const text = [data.objectif, data.siteUrl, data.societe].filter(Boolean).join(' ');
  return AUDIT_MENTION.test(text) ? 'mention' : null;
};

export const signHermesWebhook = (secret: string, timestamp: string, body: string): string =>
  createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex');

export async function notifyHermesAuditRequest(
  data: AuditRequestInput,
  config: { url?: string; secret?: string; timeoutMs?: number },
): Promise<AuditWebhookResult> {
  const url = (config.url || '').trim();
  const secret = (config.secret || '').trim();
  const trigger = auditTrigger(data);

  if (!trigger) {
    return 'skipped';
  }
  if (!url || !secret) {
    console.warn(
      `Hermes audit webhook skipped: HERMES_AUDIT_WEBHOOK_URL ${url ? 'set' : 'MISSING'}, HERMES_AUDIT_WEBHOOK_SECRET ${secret ? 'set' : 'MISSING'}`,
    );
    return 'skipped';
  }

  const pagePath = data.source?.pagePath || '';
  const body = JSON.stringify({
    event_type: 'audit_request',
    request_id: randomUUID(),
    submitted_at: new Date().toISOString(),
    trigger,
    besoin: data.besoin || '',
    besoinLabel: data.besoinLabel || '',
    nom: data.nom || '',
    email: data.email,
    societe: data.societe || '',
    siteUrl: data.siteUrl || '',
    objectif: data.objectif || '',
    format: data.format || '',
    formatLabel: data.formatLabel || '',
    source: data.source || null,
    lang: pagePath === '/en' || pagePath.startsWith('/en/') ? 'en' : 'fr',
  });
  const timestamp = Math.floor(Date.now() / 1000).toString();

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'hordeagence-contact/1.0',
        'X-Webhook-Timestamp': timestamp,
        'X-Webhook-Signature-V2': signHermesWebhook(secret, timestamp, body),
      },
      body,
      signal: AbortSignal.timeout(config.timeoutMs ?? 5000),
    });

    if (!response.ok) {
      console.error(`Hermes audit webhook: HTTP ${response.status} from ${new URL(url).host}`);
      return 'failed';
    }
    console.info(`Hermes audit webhook: sent (HTTP ${response.status})`);
    return 'sent';
  } catch (err) {
    console.error('Hermes audit webhook error:', err instanceof Error ? err.message : err);
    return 'failed';
  }
}
