import express from 'express';

import router from './routes';
import { errorHandler } from './middlewares/errorHandler';

const PORT = 3000;

const server = express();

server.use(express.json());
server.use(router);
server.use(errorHandler);
server.listen(PORT, () => {
    console.log('server running');
});
