import type { InboxMessage, PortfolioData } from '../types/portfolio';

function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

export async function fetchRemotePortfolio(baseUrl: string): Promise<PortfolioData | null> {
  const clean = normalizeBaseUrl(baseUrl);
  if (!clean) return null;
  const response = await fetch(`${clean}/api/portfolio`);
  if (!response.ok) return null;
  const json = (await response.json()) as PortfolioData;
  return json?.profile && Array.isArray(json.projects) ? json : null;
}

export async function submitContactMessage(
  baseUrl: string,
  payload: { name: string; email: string; message: string; website?: string }
): Promise<{ ok: boolean; emailSent: boolean }> {
  const clean = normalizeBaseUrl(baseUrl);
  const response = await fetch(`${clean}/api/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    emailSent?: boolean;
    error?: string;
  };
  if (!response.ok) {
    throw new Error(body.error || 'Could not send message.');
  }
  return { ok: true, emailSent: Boolean(body.emailSent) };
}

export async function loginAdmin(
  baseUrl: string,
  email: string,
  password: string
): Promise<{ token: string; admin: { email: string; name: string } }> {
  const clean = normalizeBaseUrl(baseUrl);
  const response = await fetch(`${clean}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const body = (await response.json().catch(() => ({}))) as {
    token?: string;
    admin?: { email: string; name: string };
    error?: string;
  };
  if (!response.ok || !body.token || !body.admin) {
    throw new Error(body.error || 'Invalid login credentials.');
  }
  return { token: body.token, admin: body.admin };
}

export async function savePortfolioToDb(
  baseUrl: string,
  token: string,
  payload: PortfolioData
): Promise<void> {
  const clean = normalizeBaseUrl(baseUrl);
  const response = await fetch(`${clean}/api/portfolio`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || 'Failed to save to database.');
  }
}

export async function fetchInboxMessages(
  baseUrl: string,
  token: string
): Promise<InboxMessage[]> {
  const clean = normalizeBaseUrl(baseUrl);
  const response = await fetch(`${clean}/api/messages`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || 'Failed to load messages.');
  }
  return (await response.json()) as InboxMessage[];
}

export async function setMessageRead(
  baseUrl: string,
  token: string,
  id: string,
  read: boolean
): Promise<void> {
  const clean = normalizeBaseUrl(baseUrl);
  const response = await fetch(`${clean}/api/messages/${encodeURIComponent(id)}/read`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ read }),
  });
  if (!response.ok) {
    throw new Error('Could not update message status.');
  }
}

export async function removeInboxMessage(
  baseUrl: string,
  token: string,
  id: string
): Promise<void> {
  const clean = normalizeBaseUrl(baseUrl);
  const response = await fetch(`${clean}/api/messages/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    throw new Error('Could not delete message.');
  }
}
