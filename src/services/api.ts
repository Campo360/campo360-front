const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? '';

let cachedToken: string | null = null;

export function setApiToken(token: string | null) {
  cachedToken = token;
}

function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

async function request(method: string, path: string, body?: any, retries: number = 3): Promise<{ data: any; status: number }> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (cachedToken) {
      headers['Authorization'] = `Bearer ${cachedToken}`;
    }

    if (method === 'POST' || method === 'PATCH' || method === 'PUT') {
      headers['Idempotency-Key'] = generateUUID();
    }

    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      keepalive: false,
    });

    let data: any = null;
    try { data = await response.json(); } catch { }

    if (!response.ok) {
      const error: any = new Error(data?.message ?? `Request failed with status ${response.status}`);
      error.response = { data, status: response.status };
      throw error;
    }

    return { data, status: response.status };
  } catch (e: any) {
    if (e.name === 'TypeError' && e.message === 'Network request failed' && retries > 0) {
      const delay = retries === 2 ? 300 : 1000;
      await new Promise(res => setTimeout(res, delay));
      return request(method, path, body, retries - 1);
    }
    throw e;
  }
}

const api = {
  get: (path: string) => request('GET', path),
  post: (path: string, body?: any) => request('POST', path, body),
  put: (path: string, body?: any) => request('PUT', path, body),
  patch: (path: string, body?: any) => request('PATCH', path, body),
  delete: (path: string) => request('DELETE', path),
};

export default api;

export async function uploadFormData(path: string, formData: FormData): Promise<any> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      Authorization: cachedToken ? `Bearer ${cachedToken}` : '',
    },
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message ?? 'Upload failed');
  return data;
}