import { createServer } from 'http';

const PORT = Number(process.env.MOCK_API_PORT ?? 3099);
const CITIZEN_TOKEN = 'e2e-citizen-token';
const ADMIN_TOKEN = 'e2e-admin-token';

/** @type {Array<Record<string, unknown>>} */
const reports = [];

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  });
  res.end(JSON.stringify(body));
}

function tokenRole(authHeader) {
  const auth = authHeader ?? '';
  if (auth.includes(ADMIN_TOKEN)) return 'ADMIN';
  if (auth.includes(CITIZEN_TOKEN)) return 'CITIZEN';
  return null;
}

function paginate(items, url) {
  const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
  const limit = Math.max(1, Number(url.searchParams.get('limit')) || 20);
  const status = url.searchParams.get('status');
  let filtered = items;
  if (status) filtered = items.filter((r) => r.status === status);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  return {
    data: filtered.slice(start, start + limit),
    meta: { page, limit, total, totalPages },
  };
}

const DEMO_POINTS = [
  {
    id: 'pt-1',
    name: 'ECA Chapinero demo',
    slug: 'eca-chapinero-demo',
    address: 'Cra. 7 #54-00, Bogotá',
    latitude: 4.6486,
    longitude: -74.0628,
    hours: 'Lun–Vie 8–17',
    materials: ['papel', 'plastico'],
    category: 'ECA',
  },
];

const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end();
    return;
  }

  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);
  const path = url.pathname;
  const role = tokenRole(req.headers.authorization);

  if (req.method === 'POST' && path === '/api/v1/auth/login') {
    const raw = await readBody(req);
    const body = JSON.parse(raw || '{}');
    const email = String(body.email ?? '');
    const isAdmin = email.startsWith('admin@');
    sendJson(res, 200, {
      accessToken: isAdmin ? ADMIN_TOKEN : CITIZEN_TOKEN,
      user: {
        id: isAdmin ? 'e2e-admin' : 'e2e-user',
        email: email || 'e2e@test.ecobogota.local',
        role: isAdmin ? 'ADMIN' : 'CITIZEN',
      },
    });
    return;
  }

  if (req.method === 'GET' && path === '/api/v1/auth/me') {
    if (!role) {
      sendJson(res, 401, { message: 'Unauthorized' });
      return;
    }
    sendJson(res, 200, {
      user: {
        id: role === 'ADMIN' ? 'e2e-admin' : 'e2e-user',
        email:
          role === 'ADMIN'
            ? 'admin@test.ecobogota.local'
            : 'e2e@test.ecobogota.local',
        role,
      },
    });
    return;
  }

  if (req.method === 'POST' && path === '/api/v1/reports') {
    if (!role) {
      sendJson(res, 401, { message: 'Unauthorized' });
      return;
    }
    const raw = await readBody(req);
    const body = JSON.parse(raw);
    const report = {
      id: `report-${reports.length + 1}`,
      type: body.type,
      status: 'PENDING',
      description: body.description ?? null,
      latitude: body.latitude,
      longitude: body.longitude,
      address: body.address ?? null,
      imageUrl: null,
      createdAt: new Date().toISOString(),
    };
    reports.push(report);
    sendJson(res, 201, report);
    return;
  }

  if (req.method === 'GET' && path === '/api/v1/reports/me') {
    sendJson(res, 200, paginate(reports, url));
    return;
  }

  if (req.method === 'GET' && path === '/api/v1/reports') {
    if (role !== 'ADMIN') {
      sendJson(res, 403, { message: 'Forbidden' });
      return;
    }
    sendJson(res, 200, paginate(reports, url));
    return;
  }

  if (req.method === 'PATCH' && /^\/api\/v1\/reports\/[^/]+\/status$/.test(path)) {
    if (role !== 'ADMIN') {
      sendJson(res, 403, { message: 'Forbidden' });
      return;
    }
    const id = path.split('/')[4];
    const raw = await readBody(req);
    const body = JSON.parse(raw || '{}');
    const report = reports.find((r) => r.id === id);
    if (!report) {
      sendJson(res, 404, { message: 'Not found' });
      return;
    }
    if (body.status === 'REJECTED' && !String(body.reason ?? '').trim()) {
      sendJson(res, 400, { message: 'Reject reason is required' });
      return;
    }
    report.status = body.status;
    if (body.reason) report.moderationNote = body.reason;
    sendJson(res, 200, report);
    return;
  }

  if (req.method === 'GET' && path === '/api/v1/classifications/me/stats') {
    sendJson(res, 200, {
      classificationsCount: 0,
      participationDays: 0,
      co2AvoidedKg: 0,
    });
    return;
  }

  if (req.method === 'GET' && path === '/api/v1/open-data/reports') {
    const approved = reports.filter((r) => r.status === 'RESOLVED');
    sendJson(res, 200, approved);
    return;
  }

  if (req.method === 'GET' && path === '/api/v1/open-data/points') {
    sendJson(res, 200, {
      data: DEMO_POINTS,
      meta: { page: 1, limit: 200, total: DEMO_POINTS.length, totalPages: 1 },
    });
    return;
  }

  if (req.method === 'GET' && path === '/api/v1/open-data/recyclers') {
    sendJson(res, 200, { data: [], meta: { page: 1, limit: 50, total: 0, totalPages: 1 } });
    return;
  }

  if (req.method === 'GET' && path === '/api/v1/open-data/dashboard') {
    sendJson(res, 200, {
      reports: reports.length,
      classifications: 0,
      verifiedRecyclers: 0,
      co2AvoidedKg: 0,
    });
    return;
  }

  sendJson(res, 404, { message: `Mock route not found: ${req.method} ${path}` });
});

server.listen(PORT, () => {
  console.log(`E2E mock API listening on http://localhost:${PORT}`);
});
