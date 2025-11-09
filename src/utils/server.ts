import { IncomingMessage } from 'node:http';

export const getBody = async (req: IncomingMessage): Promise<string> => {
  return new Promise((res, rej) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk.toString()));
    req.on('end', () => res(body));
    req.on('error', (err) => rej(err));
  });
};
