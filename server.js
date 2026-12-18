const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, 'data'));
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const CONFIG_PATH = path.join(DATA_DIR, 'config.json');
const PUBLIC_DIR = path.join(__dirname, 'public');

const MAX_BODY_BYTES = 12 * 1024 * 1024; // 12 MB for base64 image uploads

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const UPLOAD_MIME_TO_EXT = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
  'image/x-icon': '.ico',
  'image/vnd.microsoft.icon': '.ico',
};

function getDefaultConfig() {
  return {
    title: 'NAS 导航',
    subtitle: 'Unraid Home Server',
    defaultMode: 'auto', // 'auto' | 'lan' | 'wan'
    background: {
      type: 'preset', // 'preset' | 'url' | 'upload'
      value: 'aurora',
      blur: 0,
      overlay: 0.35,
    },
    mobileBackground: {
      type: 'same', // 'same' | 'preset' | 'url' | 'upload'
      value: 'aurora',
      blur: 0,
      overlay: 0.35,
    },
    grid: {
      showLabels: true,
      showModeBadge: true,
      nameColor: '#f8fafc',
    },
    visibility: {
      topbar: true,
      title: true,
      categories: true,
      cardGlass: true,
      iconFrame: true,
      icon: true,
      name: true,
      desc: true,
      bookmarks: true,
      bookmarkIcons: true,
      bookmarkNames: true,
      bookmarkGlass: true,
      bookmarkIconFrame: true,
    },
    layout: {
      desktopCols: 6,
      desktopRows: 0,
      mobileCols: 3,
      mobileRows: 0,
    },
    bookmarkLayout: {
      desktopCols: 6,
      desktopRows: 0,
      mobileCols: 3,
      mobileRows: 0,
      iconSize: 'inherit',
    },
    apps: [
      {
        id: 'app-unraid',
        name: 'Unraid',
        desc: '系统管理控制台',
        category: '',
        lanUrl: 'http://192.168.1.100',
        wanUrl: '',
        iconType: 'builtin',
        iconValue: 'unraid',
        color: '#f15a24',
        tileSize: '2x1',
        iconSize: 'md',
      },
      {
        id: 'app-jellyfin',
        name: 'Jellyfin',
        desc: '家庭影音媒体库',
        category: '',
        lanUrl: 'http://192.168.1.100:8096',
        wanUrl: '',
        iconType: 'builtin',
        iconValue: 'jellyfin',
        color: '#aa5cc3',
        tileSize: '2x2',
        iconSize: 'lg',
      },
      {
        id: 'app-qbittorrent',
        name: 'qBittorrent',
        desc: 'BT / PT 下载',
        category: '',
        lanUrl: 'http://192.168.1.100:8080',
        wanUrl: '',
        iconType: 'builtin',
        iconValue: 'qbittorrent',
        color: '#2f67ba',
        tileSize: '1x1',
        iconSize: 'md',
      },
      {
        id: 'app-immich',
        name: 'Immich',
        desc: '相册备份',
        category: '',
        lanUrl: 'http://192.168.1.100:2283',
        wanUrl: '',
        iconType: 'builtin',
        iconValue: 'immich',
        color: '#4250af',
        tileSize: '1x1',
        iconSize: 'md',
      },
      {
        id: 'app-vaultwarden',
        name: 'Vaultwarden',
        desc: '密码管理',
        category: '',
        lanUrl: 'http://192.168.1.100:8443',
        wanUrl: '',
        iconType: 'builtin',
        iconValue: 'vaultwarden',
        color: '#175ddc',
        tileSize: '1x1',
        iconSize: 'md',
      },
      {
        id: 'app-adguard',
        name: 'AdGuard Home',
        desc: 'DNS 广告过滤',
        category: '',
        lanUrl: 'http://192.168.1.100:3001',
        wanUrl: '',
        iconType: 'builtin',
        iconValue: 'adguard',
        color: '#68bc71',
        tileSize: '1x1',
        iconSize: 'md',
      },
    ],
    bookmarks: [
      {
        id: 'bm-github',
        name: 'GitHub',
        lanUrl: 'https://github.com',
        wanUrl: 'https://github.com',
        iconType: 'builtin',
        iconValue: 'terminal',
      },
      {
        id: 'bm-unraid-forum',
        name: 'Unraid Docs',
        lanUrl: 'https://docs.unraid.net',
        wanUrl: 'https://docs.unraid.net',
        iconType: 'builtin',
        iconValue: 'unraid',
      },
    ],
  };
}

function ensureDataStorage() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  if (!fs.existsSync(CONFIG_PATH)) {
    const initial = getDefaultConfig();
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(initial, null, 2), 'utf8');
  }
}

function readConfig() {
  try {
    const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read config.json, returning default:', err);
    return getDefaultConfig();
  }
}

function writeConfig(config) {
  const tmpPath = `${CONFIG_PATH}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(config, null, 2), 'utf8');
  fs.renameSync(tmpPath, CONFIG_PATH);
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function serveFile(res, filePath, cacheControl = 'no-store') {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        sendJson(res, 404, { error: 'Not found' });
      } else {
        sendJson(res, 500, { error: 'Internal server error' });
      }
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': data.length,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(data);
  });
}

ensureDataStorage();

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, time: new Date().toISOString() });
  }

  if (req.method === 'GET' && pathname === '/api/config') {
    return sendJson(res, 200, readConfig());
  }

  if (req.method === 'GET' && pathname === '/api/export') {
    const body = JSON.stringify(readConfig(), null, 2);
    const date = new Date().toISOString().slice(0, 10);
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
      'Content-Disposition': `attachment; filename="nas-nav-config-${date}.json"`,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    return res.end(body);
  }

  if ((req.method === 'PUT' || req.method === 'POST') && pathname === '/api/config') {
    try {
      const raw = await readRequestBody(req);
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.apps)) {
        return sendJson(res, 400, { error: 'Invalid config format' });
      }
      writeConfig(parsed);
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      const status = err.message === 'Payload too large' ? 413 : 400;
      return sendJson(res, status, { error: err.message });
    }
  }

  if (req.method === 'POST' && pathname === '/api/upload') {
    try {
      const raw = await readRequestBody(req);
      const { dataUrl } = JSON.parse(raw);
      if (typeof dataUrl !== 'string') {
        return sendJson(res, 400, { error: 'Missing dataUrl' });
      }
      const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
      if (!match) {
        return sendJson(res, 400, { error: 'Invalid data URL format' });
      }
      const mime = match[1].toLowerCase();
      const ext = UPLOAD_MIME_TO_EXT[mime];
      if (!ext) {
        return sendJson(res, 400, { error: `Unsupported image type: ${mime}` });
      }
      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.length === 0 || buffer.length > 10 * 1024 * 1024) {
        return sendJson(res, 400, { error: 'Image size must be between 1B and 10MB' });
      }
      const filename = `${crypto.randomUUID()}${ext}`;
      const targetPath = path.join(UPLOADS_DIR, filename);
      fs.writeFileSync(targetPath, buffer);
      return sendJson(res, 200, { url: `/uploads/${filename}` });
    } catch (err) {
      const status = err.message === 'Payload too large' ? 413 : 400;
      return sendJson(res, status, { error: err.message });
    }
  }

  if (req.method === 'GET' && pathname.startsWith('/uploads/')) {
    const rel = pathname.slice('/uploads/'.length);
    if (!rel || rel.includes('/') || rel.includes('\\') || rel.includes('..')) {
      return sendJson(res, 400, { error: 'Invalid filename' });
    }
    const targetPath = path.join(UPLOADS_DIR, rel);
    return serveFile(res, targetPath, 'public, max-age=31536000, immutable');
  }

  if (req.method === 'GET') {
    const safeRel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const resolved = path.resolve(PUBLIC_DIR, safeRel);
    if (!resolved.startsWith(PUBLIC_DIR)) {
      return sendJson(res, 403, { error: 'Forbidden' });
    }
    return serveFile(res, resolved, 'no-store');
  }

  sendJson(res, 405, { error: 'Method not allowed' });
});

server.listen(PORT, HOST, () => {
  console.log(`NAS Nav listening on http://${HOST}:${PORT} (data: ${DATA_DIR})`);
});
