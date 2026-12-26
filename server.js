
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomInt, randomUUID } = require('node:crypto');

const CONFIG = Object.freeze({
    HOST: '127.0.0.1',
    PORT: 3000,
    UNIVERSE: 25,
    DRAW_COUNT: 15,
    BODY_LIMIT: 1024,
    RATE_LIMIT: 30,
    RATE_WINDOW: 60_000
});

const PUBLIC_DIR = path.join(__dirname, 'public');
const INDEX_FILE = path.join(PUBLIC_DIR, 'index.html');

const clients = new Map();
let totalDraws = 0;
const drawHistory = [];
const HISTORY_LIMIT = 50;
let server;

function log(level, message) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [${level}] ${message}`);
}

function respond(res, status, data) {
    if (res.writableEnded || res.destroyed) return;

    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'no-referrer'
    });

    res.end(JSON.stringify(data));
}

function getClientAddress(req) {
    return req.socket.remoteAddress || 'unknown';
}

function rateLimit(req, res) {
    const address = getClientAddress(req);
    const now = Date.now();

    let client = clients.get(address);

    if (!client || now - client.start >= CONFIG.RATE_WINDOW) {
        client = {
            start: now,
            count: 0
        };
    }

    client.count++;
    clients.set(address, client);

    if (client.count > CONFIG.RATE_LIMIT) {
        const retryAfter = Math.max(
            1,
            Math.ceil(
                (CONFIG.RATE_WINDOW - (now - client.start)) / 1000
            )
        );

        res.setHeader('Retry-After', String(retryAfter));

        respond(res, 429, {
            success: false,
            error: 'Limite de requisições atingido.',
            retryAfter
        });

        return false;
    }

    return true;
}

function sortear() {
    const numeros = Array.from(
        { length: CONFIG.UNIVERSE },
        (_, i) => i + 1
    );

    for (let i = numeros.length - 1; i > 0; i--) {
        const j = randomInt(i + 1);

        [numeros[i], numeros[j]] =
            [numeros[j], numeros[i]];
    }

    const resultado = numeros
        .slice(0, CONFIG.DRAW_COUNT)
        .sort((a, b) => a - b);

    if (
        resultado.length !== CONFIG.DRAW_COUNT ||
        new Set(resultado).size !== CONFIG.DRAW_COUNT ||
        resultado.some(n => n < 1 || n > CONFIG.UNIVERSE)
    ) {
        throw new Error('Falha na validação do sorteio.');
    }

    return resultado;
}

function handleDraw(req, res) {
    let body = '';
    let bodySize = 0;
    let tooLarge = false;

    req.on('data', chunk => {
        bodySize += chunk.length;

        if (bodySize > CONFIG.BODY_LIMIT) {
            tooLarge = true;
            return;
        }

        if (!tooLarge) {
            body += chunk;
        }
    });

    req.on('end', () => {
        if (tooLarge) {
            return respond(res, 413, {
                success: false,
                error: 'Requisição muito grande.'
            });
        }

        if (body.trim()) {
            try {
                const parsed = JSON.parse(body);

                if (
                    parsed === null ||
                    typeof parsed !== 'object' ||
                    Array.isArray(parsed)
                ) {
                    throw new Error('Formato inválido.');
                }

                if (Object.keys(parsed).length !== 0) {
                    throw new Error('Parâmetros não permitidos.');
                }
            } catch {
                return respond(res, 400, {
                    success: false,
                    error: 'Corpo da requisição inválido.'
                });
            }
        }

        try {
            const numeros = sortear();
            totalDraws++;

            const id = randomUUID();
            const timestamp = new Date().toISOString();

            drawHistory.unshift({
                id,
                numeros: [...numeros],
                timestamp
            });

            if (drawHistory.length > HISTORY_LIMIT) {
                drawHistory.pop();
            }

            log('DRAW', `ID=${id} | 15 números sorteados`);

            respond(res, 200, {
                success: true,
                id,
                total: CONFIG.DRAW_COUNT,
                universo: CONFIG.UNIVERSE,
                numeros,
                timestamp
            });
        } catch (error) {
            log('ERROR', error.message);

            respond(res, 500, {
                success: false,
                error: 'Não foi possível realizar o sorteio.'
            });
        }
    });
}

function handleRequest(req, res) {
    const requestId = randomUUID();

    res.setHeader('X-Request-ID', requestId);

    let url;

    try {
        url = new URL(req.url, `http://${CONFIG.HOST}`);
    } catch {
        return respond(res, 400, {
            success: false,
            error: 'URL inválida.'
        });
    }

    if (req.method === 'GET' && url.pathname === '/') {
        return fs.readFile(INDEX_FILE, (error, content) => {
            if (error) {
                log('ERROR', 'Falha ao carregar index.html');

                res.writeHead(500, {
                    'Content-Type': 'text/plain; charset=utf-8'
                });

                return res.end('Erro interno do servidor.');
            }

            res.writeHead(200, {
                'Content-Type': 'text/html; charset=utf-8',
                'Cache-Control': 'no-store',
                'X-Content-Type-Options': 'nosniff',
                'X-Frame-Options': 'DENY',
                'Referrer-Policy': 'no-referrer',
                'Content-Security-Policy':
                    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
            });

            res.end(content);
        });
    }

    if (req.method === 'GET' && url.pathname === '/api/history') {
        return respond(res, 200, {
            success: true,
            total: drawHistory.length,
            limite: HISTORY_LIMIT,
            sorteios: drawHistory
        });
    }

    if (req.method === 'GET' && url.pathname === '/api/health') {
        return respond(res, 200, {
            status: 'online',
            sistema: 'GkSorte',
            versao: '2.0.0',
            universo: CONFIG.UNIVERSE,
            quantidade: CONFIG.DRAW_COUNT,
            sorteiosRealizados: totalDraws,
            uptime: Math.floor(process.uptime())
        });
    }

    if (url.pathname === '/api/draw') {
        if (req.method !== 'POST') {
            res.setHeader('Allow', 'POST');

            return respond(res, 405, {
                success: false,
                error: 'Método não permitido.'
            });
        }

        if (!rateLimit(req, res)) return;

        return handleDraw(req, res);
    }

    respond(res, 404, {
        success: false,
        error: 'Rota não encontrada.'
    });
}

server = http.createServer((req, res) => {
    handleRequest(req, res);
});

server.requestTimeout = 10_000;
server.headersTimeout = 5_000;
server.keepAliveTimeout = 5_000;

server.on('clientError', (error, socket) => {
    log('WARNING', `Erro de conexão: ${error.message}`);

    if (socket.writable) {
        socket.end(
            'HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n'
        );
    }
});

server.listen(CONFIG.PORT, CONFIG.HOST, () => {
    log('SYSTEM', 'GkSorte iniciado');
    log('SYSTEM', `Endereço: http://localhost:${CONFIG.PORT}`);
    log('SYSTEM', 'Universo: 01 até 25');
    log('SYSTEM', 'Sorteio: exatamente 15 números');
    log('SYSTEM', 'Segurança: ativa');
});

server.on('error', error => {
    log('FATAL', error.message);
    process.exitCode = 1;
});

function shutdown() {
    log('SYSTEM', 'Encerrando servidor...');

    server.close(error => {
        if (error) {
            log('ERROR', error.message);
            process.exitCode = 1;
        }

        log('SYSTEM', 'Servidor encerrado.');
    });

    server.closeIdleConnections?.();

    setTimeout(() => {
        server.closeAllConnections?.();
    }, 5000).unref();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// Limpeza periódica dos registros de limite de requisições.
const cleanup = setInterval(() => {
    const now = Date.now();

    for (const [address, client] of clients) {
        if (now - client.start >= CONFIG.RATE_WINDOW) {
            clients.delete(address);
        }
    }
}, CONFIG.RATE_WINDOW);

cleanup.unref();

