import { beforeEach, describe, expect, it, vi } from 'vitest';
import { buildChatPayload } from '../server/payloads.js';

const { create, MockGroq } = vi.hoisted(() => {
    const createFn = vi.fn();

    class GroqClientMock {
        constructor() {
            this.chat = {
                completions: {
                    create: createFn,
                },
            };
        }
    }

    return { create: createFn, MockGroq: GroqClientMock };
});

vi.mock('groq-sdk', () => ({
    default: MockGroq,
}));


const { default: router } = await import('../server/chat.routes.js');


function localPicardReply(messages = []) {
    const lastUser = [...messages]
        .reverse()
        .find((m) => m?.role === 'user' && typeof m.content === 'string');
    const text = (lastUser?.content ?? '').toLowerCase();

    if (text.includes('té') || text.includes('te')) {
        return 'Un Earl Grey, caliente. Una pausa serena ayuda a ordenar las ideas.';
    }
    return 'Adelante. Te escucho en mi despacho.';
}

async function post(body) {
    const routeLayer = router.stack.find(
        (layer) => layer.route?.path === '/chat' && layer.route.methods.post
    );
    const handler = routeLayer.route.stack[0].handle;

    const req = { body };

    return new Promise((resolve, reject) => {
        let statusCode = 200;

        const res = {
            status(code) {
                statusCode = code;
                return this;
            },
            json(payload) {
                resolve({ status: statusCode, body: payload });
                return this;
            },
        };

        Promise.resolve(handler(req, res)).catch(reject);
    });
}

const user = (content) => ({ role: 'user', content });
const completion = (content) => ({ choices: [{ message: { content } }] });

beforeEach(() => {
    create.mockReset();
    create.mockImplementation(async ({ messages }) =>
        completion(localPicardReply(messages))
    );
});

describe('POST /api/chat (sin consumir API)', () => {
    it('responde 200 con la respuesta sin espacios sobrantes', async () => {
        create.mockResolvedValueOnce(completion('  Adelante.  '));

        const res = await post({ messages: [user('hola')] });

        expect(res).toEqual({ status: 200, body: { reply: 'Adelante.' } });
        expect(create).toHaveBeenCalledTimes(1);
        expect(create).toHaveBeenCalledWith(buildChatPayload([user('hola')]));
    });

    it('usa el mock local sin llamar a API externa cuando no se sobreescribe', async () => {
        const res = await post({ messages: [user('té')] });

        expect(res.status).toBe(200);
        expect(typeof res.body.reply).toBe('string');
        expect(res.body.reply.length).toBeGreaterThan(0);
        expect(create).toHaveBeenCalledTimes(1);
    });

    it('responde 400 sin llamar a Groq si el mensaje no es válido', async () => {
        const res = await post({ messages: [] });

        expect(res.status).toBe(400);
        expect(res.body.error).toBe('Envía un mensaje válido.');
        expect(create).not.toHaveBeenCalled();
    });

    it.each([
        ['una respuesta en blanco', completion('   ')],
        ['ninguna opción', { choices: [] }],
    ])('responde 502 si el modelo devuelve %s', async (_, result) => {
        create.mockResolvedValueOnce(result);

        const res = await post({ messages: [user('hola')] });

        expect(res.status).toBe(502);
        expect(res.body.error).toBe('El modelo no devolvió una respuesta.');
    });

    it('responde 502 sin filtrar detalles si Groq falla', async () => {
        create.mockRejectedValueOnce(new Error('clave secreta inválida'));

        const res = await post({ messages: [user('hola')] });

        expect(res).toEqual({ status: 502, body: { error: 'No se pudo contactar al modelo.' } });
    });
});