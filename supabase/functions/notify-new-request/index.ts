/**
 * Supabase Edge Function (Deno): notifies the team when a request is created.
 *
 * Called by a Database Webhook on INSERT into public.requests, which posts
 * { type, table, schema, record, old_record }. The webhook must send the
 * header `x-webhook-secret` with the value of the WEBHOOK_SECRET secret.
 *
 * Channels (each optional, configure one or both):
 *   - Telegram: TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
 *   - E-mail via Resend: RESEND_API_KEY + NOTIFY_EMAIL_TO (comma-separated) + NOTIFY_EMAIL_FROM
 * Optional: ADMIN_URL (e.g. https://www.example.com/admin/) adds a direct link to the request.
 *
 * Deploy: supabase functions deploy notify-new-request --no-verify-jwt
 * Logs never contain personal data (only the DG-XXXXXXXX reference).
 */

interface RequestRow {
  id: string;
  source: string;
  full_name: string;
  phone: string;
  wilaya: string | null;
  category: string | null;
  service: string | null;
  subject: string | null;
  message: string;
  contact_method: string;
  lang: string;
  attachment_path: string | null;
}

interface WebhookPayload {
  type?: string;
  table?: string;
  schema?: string;
  record?: Partial<RequestRow> | null;
}

interface ChannelResult {
  ok: boolean;
  status: number;
}

const SOURCE_LABEL: Record<string, string> = {
  request_form: 'Demande de service',
  contact_form: 'Formulaire de contact',
};

const CONTACT_LABEL: Record<string, string> = {
  whatsapp: 'WhatsApp',
  phone: 'Appel téléphonique',
  email: 'E-mail',
};

const LANG_LABEL: Record<string, string> = { fr: 'français', ar: 'arabe', en: 'anglais' };

const MESSAGE_EXCERPT = 500;
const TIMEOUT_MS = 10_000;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

/** Same rule as requestReference() in src/lib/backend/types.ts. */
function requestReference(id: string): string {
  return `DG-${id.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
}

/** Constant-time comparison of the shared secret. */
function safeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  let diff = left.length ^ right.length;
  const length = Math.max(left.length, right.length);
  for (let i = 0; i < length; i++) diff |= (left[i] ?? 0) ^ (right[i] ?? 0);
  return diff === 0;
}

function isRequestRow(record: Partial<RequestRow> | null | undefined): record is RequestRow {
  return Boolean(
    record &&
      typeof record.id === 'string' &&
      typeof record.full_name === 'string' &&
      typeof record.phone === 'string' &&
      typeof record.message === 'string',
  );
}

function adminLink(id: string): string | null {
  const base = Deno.env.get('ADMIN_URL');
  if (!base) return null;
  try {
    const url = new URL(base);
    url.searchParams.set('view', 'requests');
    url.searchParams.set('id', id);
    return url.toString();
  } catch {
    return null;
  }
}

function buildNotification(record: RequestRow): { subject: string; text: string } {
  const reference = requestReference(record.id);
  const source = SOURCE_LABEL[record.source] ?? record.source;
  const message =
    record.message.length > MESSAGE_EXCERPT ? `${record.message.slice(0, MESSAGE_EXCERPT).trimEnd()}…` : record.message;
  const wilaya = record.wilaya === 'abroad' ? "À l'étranger" : record.wilaya;

  const lines: string[] = [
    `Nouvelle demande ${reference}`,
    '',
    `Source : ${source}`,
    `Nom : ${record.full_name}`,
    `Téléphone : ${record.phone}`,
  ];
  if (wilaya) lines.push(`Wilaya : ${wilaya}`);
  if (record.service) lines.push(`Service : ${record.service}${record.category ? ` (${record.category})` : ''}`);
  if (record.subject) lines.push(`Objet : ${record.subject}`);
  lines.push(`Contact préféré : ${CONTACT_LABEL[record.contact_method] ?? record.contact_method}`);
  lines.push(`Langue du site : ${LANG_LABEL[record.lang] ?? record.lang}`);
  if (record.attachment_path) lines.push('Pièce jointe : oui');
  lines.push('', 'Message :', message);

  const link = adminLink(record.id);
  if (link) lines.push('', `Ouvrir dans l'administration : ${link}`);

  return { subject: `Nouvelle demande ${reference} — ${source}`, text: lines.join('\n') };
}

async function send(request: () => Promise<Response>): Promise<ChannelResult> {
  try {
    const response = await request();
    // Drain the body so the connection can be reused; its content is not logged.
    await response.body?.cancel();
    return { ok: response.ok, status: response.status };
  } catch {
    return { ok: false, status: 0 };
  }
}

function sendTelegram(token: string, chatId: string, text: string): Promise<ChannelResult> {
  return send(() =>
    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // Plain text (no parse_mode): names and messages need no escaping.
      body: JSON.stringify({ chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }),
  );
}

function sendEmail(apiKey: string, from: string, to: string[], subject: string, text: string): Promise<ChannelResult> {
  return send(() =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, subject, text }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }),
  );
}

Deno.serve(async (request: Request): Promise<Response> => {
  if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);

  const secret = Deno.env.get('WEBHOOK_SECRET') ?? '';
  if (!secret) console.error('[notify-new-request] WEBHOOK_SECRET is not set: every call is rejected.');
  const provided = request.headers.get('x-webhook-secret') ?? '';
  if (!secret || !provided || !safeEqual(provided, secret)) {
    return json({ ok: false, error: 'unauthorized' }, 401);
  }

  let payload: WebhookPayload;
  try {
    payload = (await request.json()) as WebhookPayload;
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  if (payload.type !== 'INSERT' || payload.table !== 'requests' || !isRequestRow(payload.record)) {
    return json({ ok: true, skipped: true, note: 'Only INSERT events on public.requests are handled.' });
  }

  const record = payload.record;
  const reference = requestReference(record.id);
  const { subject, text } = buildNotification(record);
  const results: Record<string, ChannelResult> = {};

  const telegramToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
  const telegramChatId = Deno.env.get('TELEGRAM_CHAT_ID');
  if (telegramToken && telegramChatId) {
    results.telegram = await sendTelegram(telegramToken, telegramChatId, text);
  }

  const resendKey = Deno.env.get('RESEND_API_KEY');
  const emailFrom = Deno.env.get('NOTIFY_EMAIL_FROM');
  const emailTo = (Deno.env.get('NOTIFY_EMAIL_TO') ?? '')
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean);
  if (resendKey && emailFrom && emailTo.length > 0) {
    results.email = await sendEmail(resendKey, emailFrom, emailTo, subject, text);
  }

  const channels = Object.keys(results);
  if (channels.length === 0) {
    console.log(`[notify-new-request] ${reference}: no notification channel configured.`);
    return json({
      ok: true,
      reference,
      sent: [],
      note: 'No channel configured: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID, and/or RESEND_API_KEY, NOTIFY_EMAIL_TO and NOTIFY_EMAIL_FROM.',
    });
  }

  const ok = channels.every((channel) => results[channel].ok);
  console.log(
    `[notify-new-request] ${reference}: ${channels
      .map((channel) => `${channel}=${results[channel].ok ? 'sent' : `failed (${results[channel].status})`}`)
      .join(', ')}`,
  );
  return json({ ok, reference, results }, ok ? 200 : 502);
});
