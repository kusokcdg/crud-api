import { IncomingMessage } from 'node:http';
import { HttpResponse } from './interfaces/server.js';
import { inMemoryRepo as storage } from './store.js';
import { getBody } from './utils/server.js';
import { User } from './interfaces/user.js';
import { isCreateUser, isUpdateUser, UUID_REGEXP } from './utils/validators.js';
import { randomUUID, UUID } from 'node:crypto';

export const ROUTE = '/api/users';

export const findAll = (): HttpResponse<object> => {
  return { status: 200, message: 'ok', data: { ...storage } };
};

export const findOne = (url: string): HttpResponse => {
  if (!url.startsWith('/')) return { status: 404, message: 'Resource not exist.' };
  if (!UUID_REGEXP.test(url.slice(1))) return { status: 400, message: 'UUID is invalid.' };
  const idUser = url.slice(1);
  const foundedUser = storage.find((user) => user.id === idUser);
  if (!foundedUser) return { status: 404, message: `User with id ${idUser} not found` };
  return { status: 200, message: 'ok', data: { ...foundedUser } };
};

export const create = async (req: IncomingMessage): Promise<HttpResponse> => {
  const body = await getBody(req);
  const entryData: Omit<User, 'id'> = JSON.parse(body);
  let response: HttpResponse = { status: 400, message: 'Sorry, unknown body.' };
  if (isCreateUser(entryData)) {
    const newUser: User = { ...entryData, id: randomUUID() };
    storage.push(newUser);
    response = { status: 201, message: 'ok', data: { ...newUser } };
  }
  return response;
};

export const update = async (req: IncomingMessage, url: string): Promise<HttpResponse> => {
  const remainUrl = url.slice(ROUTE.length);
  if (!remainUrl.startsWith('/')) return { status: 404, message: 'Resource not exist.' };
  if (!UUID_REGEXP.test(remainUrl.slice(1))) return { status: 400, message: 'UUID is invalid.' };
  const idUser = remainUrl.slice(1);
  const body = await getBody(req);
  const entryData: Omit<User, 'id'> = JSON.parse(body);
  let response: HttpResponse = { status: 400, message: 'Sorry, unknown body.' };
  if (isUpdateUser(entryData)) {
    const iFoundedUser = storage.findIndex((user) => user.id === idUser);
    if (iFoundedUser === -1) return { status: 404, message: `User with id ${idUser} not found` };
    storage.splice(iFoundedUser, 1, { ...entryData, id: idUser as UUID });
    const foundedUser = storage.find((user) => user.id === idUser);
    response = { status: 201, message: 'ok', data: { ...foundedUser } };
  }
  return response;
};

export const remove = (url: string): HttpResponse => {
  const remainUrl = url.slice(ROUTE.length);
  if (!remainUrl.startsWith('/')) return { status: 404, message: 'Resource not exist.' };
  if (!UUID_REGEXP.test(remainUrl.slice(1))) return { status: 400, message: 'UUID is invalid.' };
  const idUser = remainUrl.slice(1);
  const foundedUser = storage.find((user) => user.id === idUser);
  if (!foundedUser) return { status: 404, message: `User with id ${idUser} not found` };
  const iFoundedUser = storage.findIndex((user) => user.id === idUser);
  storage.splice(iFoundedUser, 1);
  return { status: 204, message: 'ok' };
};
