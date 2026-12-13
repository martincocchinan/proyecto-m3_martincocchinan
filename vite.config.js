import 'dotenv/config';
import express from 'express';
import chatRouter from './server/chat.routes.js';

// La API de Express corre dentro de Vite: un solo comando, un solo puerto
function chatApi() {
    const api = express();
    api.use(express.json());
    api.use(chatRouter);

    const mount = (server) => {
        server.middlewares.use('/api', api);
    };

    return { name: 'chat-api', configureServer: mount, configurePreviewServer: mount };
}

export default {
    plugins: [chatApi()],
};