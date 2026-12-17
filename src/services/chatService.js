import { COMPANY_CONFIG } from '../config/company';

const SESSION_KEY = 'khan_chat_session';
const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
let sessionId;

function getSessionId() {
  if (sessionId) return sessionId;
  try {
    sessionId = window.sessionStorage.getItem(SESSION_KEY) || newId();
    window.sessionStorage.setItem(SESSION_KEY, sessionId);
  } catch {
    sessionId = newId();
  }
  return sessionId;
}

// n8n replies with JSON ({ output }) or, when streaming, one JSON object per line.
function readReply(raw) {
  const pick = (d) => {
    const item = Array.isArray(d) ? d[0] : d;
    return item?.output ?? item?.text ?? item?.message ?? '';
  };
  try {
    return pick(JSON.parse(raw));
  } catch {
    const lines = raw.split('\n').filter((l) => l.trim());
    try {
      return lines
        .map((l) => JSON.parse(l))
        .filter((c) => c.type === 'item')
        .map((c) => c.content ?? '')
        .join('');
    } catch {
      return raw;
    }
  }
}

export async function sendChatMessage(text) {
  const res = await fetch(COMPANY_CONFIG.chatWebhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'sendMessage', sessionId: getSessionId(), chatInput: text }),
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`Chat request failed: ${res.status}`);
  const reply = readReply(await res.text());
  if (!reply) throw new Error('Empty chat reply');
  return String(reply);
}
