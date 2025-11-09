import { IncomingMessage } from 'node:http';
import { HttpResponse } from './interfaces/server.js';
import { inMemoryRepo as storage } from './store.js';
import { getBody } from './utils/server.js';
import { User } from './interfaces/user.js';
import { isCreateUser, UUID_REGEXP } from './utils/validators.js';
import { randomUUID } from 'node:crypto';

export const ROUTE = '/api/users';

export const findAll = (): HttpResponse<object> => {
  return { status: 200, message: 'ok', data: { ...storage } };
};

export const create = async (req: IncomingMessage): Promise<HttpResponse> => {
  try {
    const body = await getBody(req);
    const entryData: Omit<User, 'id'> = JSON.parse(body);
    let response: HttpResponse = { status: 400, message: 'Sorry, unknown body.' };
    if (isCreateUser(entryData)) {
      const newUser: User = { ...entryData, id: randomUUID() };
      storage.push(newUser);
      response = { status: 201, message: 'ok', data: { ...newUser } };
    }
    return response;
  } catch (error) {
    console.log(error);
    return {
      status: 500,
      message: 'Internal error server.',
    };
  }
};

export const remove = (url: string): HttpResponse => {
  const remainUrl = url.slice(ROUTE.length);
  if (!remainUrl.startsWith('/')) return { status: 404, message: 'Resource not exist.' };
  if (!UUID_REGEXP.test(remainUrl.slice(1))) return { status: 400, message: 'UUID is invalid.' };
  const idUser = remainUrl.slice(1);
  const foundedUser = storage.find((user) => user.id === idUser);
  const iFoundedUser = storage.findIndex((user) => user.id === idUser);
  storage.splice(iFoundedUser, 1);
  if (!foundedUser) return { status: 404, message: `User with id ${idUser} not found` };
  return { status: 204, message: 'ok' };
};
