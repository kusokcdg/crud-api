import { createServer, IncomingMessage, ServerResponse } from 'node:http';
import type { HttpResponse } from './interfaces/server.js';
import { create, findAll, findOne, remove, ROUTE, update } from './api-user.js';

const PORT: number = Number(process.env?.PORT) || 4000;

const handleResponse = (
  res: ServerResponse<IncomingMessage> & {
    req: IncomingMessage;
  },
  response: HttpResponse,
) => {
  res.writeHead(
    response.status,
    response.message,
    response.data ? { 'Content-Type': 'application/json' } : undefined,
  );
  res.end(JSON.stringify(response.data));
};

const handleRequest = async (req: IncomingMessage): Promise<HttpResponse> => {
  if (!req.url?.startsWith(ROUTE)) {
    return { status: 404, message: 'Sorry, not found resource by your URL' };
  }
  const response: HttpResponse<object> = {
    status: 404,
    message: 'Sorry, not found resource by your request',
  };

  switch (req.method) {
    case 'GET': {
      const remainUrl = req.url.slice(ROUTE.length);
      if (remainUrl === '') return findAll();
      return findOne(remainUrl);
    }
    case 'POST': {
      return await create(req);
    }
    case 'PUT': {
      return await update(req, req.url);
    }
    case 'DELETE': {
      return remove(req.url);
    }
    default:
      return response;
  }
};

const server = createServer((req, res) => {
  handleRequest(req)
    .then((data) => handleResponse(res, data))
    .catch((err) => {
      console.error(err);
      handleResponse(res, { status: 500, message: 'Internal server error' });
    });
});
console.log(`listen port:${PORT}`);
server.listen(PORT);
